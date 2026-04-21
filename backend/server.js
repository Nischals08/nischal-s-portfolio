const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
const crypto = require('crypto');

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Utility to create SHA-256 hash
const generateHash = (previousHash, name, email, subject, message, timestamp) => {
    const data = `${previousHash}${name}${email}${subject}${message}${timestamp}`;
    return crypto.createHash('sha256').update(data).digest('hex');
};

app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        // 1. Get the previous block's hash (or use Genesis hash if first)
        const lastMessage = await prisma.contactMessage.findFirst({
            orderBy: { id: 'desc' }
        });
        
        const previousHash = lastMessage ? lastMessage.hash : 'GENESIS_BLOCK_000000000000000000000';
        const timestamp = new Date();
        
        // 2. Generate current block hash
        const hash = generateHash(previousHash, name, email, subject, message, timestamp.toISOString());
        
        // 3. Save "Block" to DB
        const newMessage = await prisma.contactMessage.create({
            data: {
                name,
                email,
                subject: subject || '',
                message,
                previousHash,
                hash,
                timestamp
            }
        });
        
        res.status(201).json({ success: true, block: newMessage });
    } catch (error) {
        console.error('Submission Error:', error);
        res.status(500).json({ success: false, error: 'Failed to log securely.' });
    }
});

app.get('/api/verify', async (req, res) => {
    try {
        // Return all messages so the frontend can verify the chain
        const messages = await prisma.contactMessage.findMany({
            orderBy: { id: 'asc' }
        });
        res.json({ success: true, chain: messages });
    } catch (error) {
        console.error('Verification Error:', error);
        res.status(500).json({ success: false, error: 'Failed to verify chain.' });
    }
});

app.get('/api/messages', async (req, res) => {
    try {
        const messages = await prisma.contactMessage.findMany({
            orderBy: { id: 'desc' }
        });
        res.json({ success: true, messages });
    } catch (error) {
        console.error('Fetch Error:', error);
        res.status(500).json({ success: false, error: 'Failed to fetch messages.' });
    }
});

app.listen(PORT, () => {
    console.log(`[Blockchain Secured] Backend running on port ${PORT}`);
});
