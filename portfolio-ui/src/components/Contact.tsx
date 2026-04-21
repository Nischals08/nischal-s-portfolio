"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [contactData, setContactData] = useState({
    email: "nischals.shiva@gmail.com",
    whatsapp: "+91 6363 405 455",
    linkedin: "https://www.linkedin.com/in/nischal-s",
    location: "Bengaluru"
  });

  useEffect(() => {
    const fetchLocalData = () => {
      try {
        const stored = localStorage.getItem("portfolio_contact");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.email || parsed.whatsapp) {
            setContactData(prev => ({...prev, ...parsed}));
          }
        }
      } catch (e) {}
    };
    fetchLocalData();
    window.addEventListener("portfolio_updated", fetchLocalData);
    window.addEventListener("storage", fetchLocalData);
    return () => {
      window.removeEventListener("portfolio_updated", fetchLocalData);
      window.removeEventListener("storage", fetchLocalData);
    };
  }, []);

  const [blockHash, setBlockHash] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");
    setBlockHash(null);

    try {
      let fileData = null;
      let fileName = null;

      if (file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        
        await new Promise<void>((resolve, reject) => {
          reader.onload = () => {
            fileData = reader.result;
            fileName = file.name;
            resolve();
          };
          reader.onerror = reject;
        });
      }

      // WORKAROUND: Mapped phone -> subject and fileData -> message to avoid OneDrive DB locks
      const mappedSubject = formData.phone;
      let finalMessage = formData.message;
      
      if (fileData) {
        finalMessage += `\n\n--- ATTACHED_FILE: ${fileName} ---\n[Base64 Data Attached to Ledger, Downloadable from DB]`;
        // Only append data if you actually need to upload it, but base64 strings can be huge and crash basic dev nodes.
        // For a local SQLite, we'll append a summary, or we could append the whole base64. Let's append the base64!
        finalMessage += `\n${fileData}`; 
      }

      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
           name: formData.name, 
           email: formData.email, 
           subject: mappedSubject, 
           message: finalMessage 
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setBlockHash(data.block.hash);
        setFormData({ name: "", email: "", phone: "", message: "" });
        setFile(null);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#ededed]">
          Contact <span className="neon-text-cyan">me</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-5 gap-12">
        {/* Left: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 space-y-8"
        >
          <p className="text-gray-400 font-[family-name:var(--font-inter)]">
            Open for opportunities in Secure Systems, Embedded AI, and Networking. Reach out via the terminal form or direct links.
          </p>

          <div className="space-y-6">
            <div>
              <p className="text-xs text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] mb-1">EMAIL_PROTOCOL</p>
              <a 
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${contactData.email}`} 
                target="_blank"
                className="text-xl font-[family-name:var(--font-orbitron)] text-[#00f5ff] hover:text-white transition-colors"
              >
                {contactData.email}
              </a>
            </div>
            
            <div>
              <p className="text-xs text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] mb-1">VOICE_COMM / WA</p>
              <a 
                href={`https://wa.me/${contactData.whatsapp.replace(/\D/g,'')}`} 
                target="_blank"
                className="text-xl font-[family-name:var(--font-orbitron)] text-[#00f5ff] hover:text-white transition-colors"
              >
                {contactData.whatsapp}
              </a>
            </div>

            <div>
              <p className="text-xs text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] mb-1">LINKEDIN_NODE</p>
              <a 
                href={contactData.linkedin} 
                target="_blank"
                className="text-xl font-[family-name:var(--font-orbitron)] text-[#00f5ff] hover:text-white transition-colors break-all"
              >
                [LINKEDIN]
              </a>
            </div>
            
            {contactData.location && (
              <div>
                <p className="text-xs text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] mb-1">LOCATION_NODE</p>
                <div className="text-xl font-[family-name:var(--font-orbitron)] text-[#00f5ff]">
                  {contactData.location}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3 glassmorphism p-8 rounded-xl relative"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-[#00f5ff] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider">Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/60 border border-gray-800 focus:border-[#7B2FFF] outline-none text-[#ededed] p-3 font-[family-name:var(--font-inter)] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-[#00f5ff] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider">Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/60 border border-gray-800 focus:border-[#7B2FFF] outline-none text-[#ededed] p-3 font-[family-name:var(--font-inter)] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#00f5ff] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider">Phone Number</label>
              <input 
                required
                type="text" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-black/60 border border-gray-800 focus:border-[#7B2FFF] outline-none text-[#ededed] p-3 font-[family-name:var(--font-inter)] transition-colors"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs text-[#00f5ff] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider">Upload Document (Optional)</label>
              <input 
                type="file" 
                accept=".doc,.docx,.ppt,.pptx,.xlsx,.csv,.pdf,.png,.jpg"
                onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                className="w-full bg-black/60 border border-gray-800 focus:border-[#7B2FFF] outline-none text-gray-400 p-2 font-[family-name:var(--font-inter)] transition-colors text-sm file:mr-4 file:py-2 file:px-4 file:rounded-none file:border-0 file:text-sm file:bg-[#00f5ff]/10 file:text-[#00f5ff] hover:file:bg-[#00f5ff]/20 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs text-[#00f5ff] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider">Message</label>
              <textarea 
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-black/60 border border-gray-800 focus:border-[#7B2FFF] outline-none text-[#ededed] p-3 font-[family-name:var(--font-inter)] transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              disabled={loading}
              type="submit"
              className="w-full py-4 bg-[#7B2FFF]/10 border border-[#7B2FFF] text-[#7B2FFF] hover:bg-[#7B2FFF] hover:text-white font-[family-name:var(--font-jetbrains)] uppercase tracking-widest transition-all duration-300 disabled:opacity-50"
            >
              {loading ? "SUBMITTING..." : "SUBMIT"}
            </button>

            {status === "success" && (
              <div className="mt-4 p-4 border border-[#00f5ff] bg-[#00f5ff]/10 text-[#00f5ff]">
                <p className="font-[family-name:var(--font-jetbrains)] text-sm mb-2">ACK: Message logged securely on SQLite Ledger.</p>
                {blockHash && (
                  <div className="break-all">
                    <p className="text-xs text-gray-400">BLOCK_HASH_VERIFY:</p>
                    <p className="text-xs font-mono text-green-400">{blockHash}</p>
                  </div>
                )}
              </div>
            )}
            
            {status === "error" && (
              <div className="mt-4 p-4 border border-red-500 bg-red-500/10 text-red-500 font-[family-name:var(--font-jetbrains)] text-sm">
                ERR: Transmission Failed. Local server down?
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
