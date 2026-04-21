"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ethers } from "ethers";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [account, setAccount] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const connectWallet = async () => {
    if (typeof window !== "undefined" && (window as any).ethereum) {
        try {
            const provider = new ethers.BrowserProvider((window as any).ethereum);
            const signer = await provider.getSigner();
            const address = await signer.getAddress();
            setAccount(address);
            
            // Dispatch event for other components (like Hero) to listen to
            const event = new CustomEvent('web3-connected', { detail: { address } });
            window.dispatchEvent(event);
        } catch (err) {
            console.error("Web3 connection rejected");
        }
    } else {
        alert("Web3 Provider not found. Please install MetaMask!");
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/60 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-bold font-[family-name:var(--font-orbitron)] text-[#00f5ff] uppercase tracking-wider">
          Nischal S
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["About", "Experience", "Projects", "Education", "Certifications", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="terminal-link capitalize text-sm font-semibold tracking-widest"
            >
              {item}
            </a>
          ))}
          
          {/* Web3 Connect Button */}
          <button 
            onClick={connectWallet}
            className={`border px-4 py-1.5 text-xs font-[family-name:var(--font-jetbrains)] transition-all ${
              account 
                ? "border-green-500 text-green-400 bg-green-500/10 shadow-[0_0_10px_rgba(34,197,94,0.3)]" 
                : "border-[#00f5ff] text-[#00f5ff] hover:bg-[#00f5ff]/10"
            }`}
          >
            {account ? `[ ${account.slice(0, 6)}...${account.slice(-4)} ]` : "CONNECT_WALLET"}
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
