"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  useEffect(() => {
     if (localStorage.getItem("adminToken")) {
         router.push("/admin/dashboard");
     }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (res.ok) {
        localStorage.setItem("adminToken", data.token);
        router.push("/admin/dashboard");
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white flex flex-col items-center justify-center font-jetbrains px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glassmorphism p-10 border border-neonViolet rounded-lg flex flex-col items-center w-full max-w-md shadow-neonViolet"
      >
        <h1 className="font-syne font-bold text-2xl text-electricCyan mb-2">SYSTEM_LOCKED</h1>
        <p className="text-gray-400 text-sm md:-ml-0 text-center mb-8">Establish secure handshake.</p>
        
        <form onSubmit={handleLogin} className="w-full space-y-4">
           <input 
            type="email" 
            placeholder="EMAIL_ADDRESS"
            className="w-full bg-black/60 border border-gray-700 text-center text-electricCyan tracking-widest p-3 focus:outline-none focus:border-electricCyan"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="ACCESS_CODE"
            className="w-full bg-black/60 border border-gray-700 text-center text-electricCyan tracking-widest p-3 focus:outline-none focus:border-electricCyan"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="text-red-500 text-xs text-center">HANDSHAKE_FAILED</p>}
          <button type="submit" className="w-full border border-neonViolet py-2 hover:bg-neonViolet/20 transition-all font-bold">
            AUTHENTICATE
          </button>
        </form>
      </motion.div>
    </div>
  );
}
