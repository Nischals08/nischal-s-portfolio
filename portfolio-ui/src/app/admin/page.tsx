"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, Mail, Clock, Download } from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "admin123") {
      setIsAuthenticated(true);
      setError("");
      fetchMessages();
    } else {
      setError("ACCESS_DENIED: Invalid Master Key");
      setPasswordInput("");
    }
  };

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/messages");
      const data = await res.json();
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (err) {
      console.error("Failed to fetch", err);
      setError("COMM_ERROR: Failed to establish link to Ledger.");
    } finally {
      setLoading(false);
    }
  };

  const formatPayload = (message: string) => {
    if (!message) return "";
    
    // Check if there is an attached base64 file string so we can truncate it for the UI
    const parts = message.split("\n--- ATTACHED_FILE: ");
    if (parts.length > 1) {
      const topContent = parts[0];
      const filenameMatch = parts[1].split(" ---\n")[0];
      return (
        <div>
          <p>{topContent}</p>
          <div className="mt-4 p-3 bg-indigo-900/20 border border-indigo-500/30 rounded flex items-center gap-2">
            <Download className="w-4 h-4 text-indigo-400" />
            <span className="text-xs text-indigo-300 font-[family-name:var(--font-jetbrains)]">{filenameMatch} [Extract from SQLite DB directly]</span>
          </div>
        </div>
      );
    }
    return <p>{message}</p>;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#7B2FFF]/10 via-[#050505]/50 to-[#050505]"></div>
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="z-10 w-full max-w-md glassmorphism p-8 rounded-xl border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.1)] relative"
        >
          <div className="flex justify-center mb-6">
            <Lock className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-2xl font-[family-name:var(--font-syne)] uppercase font-bold text-center text-red-500 mb-2">
            Restricted Access
          </h2>
          <p className="text-xs text-gray-500 text-center font-[family-name:var(--font-jetbrains)] mb-8">
            ENTER_MASTER_KEY_TO_UNLOCK_LEDGER
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input 
                type="password" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="********"
                className="w-full bg-[#111] border border-red-500/50 focus:border-red-500 outline-none text-red-500 p-4 font-[family-name:var(--font-jetbrains)] transition-colors text-center font-bold tracking-[0.5em]"
              />
            </div>
            {error && <p className="text-xs text-red-500 font-[family-name:var(--font-jetbrains)] text-center animate-pulse">{error}</p>}
            
            <button 
              type="submit"
              className="w-full py-4 bg-red-500/10 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white font-[family-name:var(--font-jetbrains)] uppercase tracking-widest transition-all duration-300"
            >
              AUTHENTICATE
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-12 mt-16 md:mt-24">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#00f5ff]/30 pb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Unlock className="w-6 h-6 text-[#00f5ff]" />
              <h1 className="text-3xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#00f5ff]">
                Command Center
              </h1>
            </div>
            <p className="text-gray-400 font-[family-name:var(--font-jetbrains)] text-sm">
              SECURE_LEDGER_ACCESS_GRANTED // OVERSEER_MODE: ACTIVE
            </p>
          </div>
          <button 
            onClick={() => { fetchMessages(); setError("") }} 
            className="mt-4 md:mt-0 text-xs px-4 py-2 border border-[#7B2FFF] text-[#7B2FFF] hover:bg-[#7B2FFF]/10 font-[family-name:var(--font-jetbrains)] transition-colors"
          >
            {loading ? "SYNCING..." : "SYNC_LEDGER"}
          </button>
        </div>

        {error && <div className="p-4 border border-red-500 text-red-500 font-[family-name:var(--font-jetbrains)] text-sm bg-red-500/10">{error}</div>}

        <div className="grid lg:grid-cols-2 gap-8">
          {messages.length === 0 && !loading && (
            <div className="col-span-full h-64 border border-dashed border-gray-800 flex items-center justify-center text-gray-500 font-[family-name:var(--font-jetbrains)] text-sm">
              NO_TRANSMISSIONS_DETECTED
            </div>
          )}

          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="glassmorphism rounded-xl border-l-4 border-l-[#00f5ff] hover:border-l-[#7B2FFF] transition-colors p-6 flex flex-col"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-[family-name:var(--font-syne)] font-bold text-white mb-1">
                    {msg.name}
                  </h3>
                  <div className="flex flex-col gap-1 text-sm text-gray-400 font-[family-name:var(--font-jetbrains)]">
                    <span>{msg.email}</span>
                    <span className="text-[#7B2FFF]">{msg.subject || "No Comm Frequency logged."}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-500 font-[family-name:var(--font-jetbrains)] text-right">
                  <Clock className="w-3 h-3" />
                  {new Date(msg.timestamp).toLocaleString()}
                </div>
              </div>

              <div className="bg-black/40 border border-gray-800 rounded p-4 mb-6 flex-grow font-[family-name:var(--font-inter)] text-gray-300 text-sm whitespace-pre-wrap">
                {formatPayload(msg.message)}
              </div>

              <div className="flex items-center justify-between mt-auto">
                <div className="text-[10px] text-gray-600 font-[family-name:var(--font-jetbrains)] break-all truncate max-w-[200px]">
                  HASH: {msg.hash?.slice(0, 16)}...
                </div>
                <a 
                  href={`mailto:${msg.email}?subject=RE: Nischal S - Portfolio Inquiry&body=Hi ${msg.name},\n\nThank you for reaching out via my portfolio!` }
                  className="flex items-center gap-2 px-6 py-2 bg-[#00f5ff]/10 hover:bg-[#00f5ff] text-[#00f5ff] hover:text-black border border-[#00f5ff] transition-colors font-[family-name:var(--font-jetbrains)] text-xs uppercase"
                >
                  <Mail className="w-4 h-4" />
                  EXECUTE_REPLY
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
