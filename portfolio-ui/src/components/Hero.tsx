"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [web3Address, setWeb3Address] = useState<string | null>(null);
  const [homeData, setHomeData] = useState({ headline: "HELLO_WORLD", subheading: "I build" });

  useEffect(() => {
    const fetchLocalData = () => {
      const stored = localStorage.getItem("portfolio_home");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setHomeData(prev => ({ 
            ...prev, 
            headline: parsed.headline || prev.headline, 
            subheading: parsed.subheading || prev.subheading 
          }));
        } catch (e) {}
      }
    };
    fetchLocalData();
    window.addEventListener("portfolio_updated", fetchLocalData);
    return () => window.removeEventListener("portfolio_updated", fetchLocalData);
  }, []);

  useEffect(() => {
    const handleWeb3 = (e: Event) => {
      const customEvent = e as CustomEvent;
      setWeb3Address(customEvent.detail.address);
    };
    window.addEventListener("web3-connected", handleWeb3 as EventListener);
    return () => window.removeEventListener("web3-connected", handleWeb3 as EventListener);
  }, []);

  const titles = [
    "Secure Edge AI",
    "Embedded Systems",
    "Cybersecurity Engineer",
  ];
  
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden">
      
      <div className="z-10 text-center flex flex-col items-center pointer-events-none">
        <h1 
          className="text-6xl md:text-8xl font-black font-[family-name:var(--font-syne)] uppercase glitch tracking-tighter"
          data-text={homeData.headline}
        >
          {homeData.headline}
        </h1>
        
        <h2 className="mt-6 text-2xl md:text-3xl font-[family-name:var(--font-orbitron)] text-[#ededed]">
          {homeData.subheading} <br className="md:hidden" />
          <motion.span 
            key={titleIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="neon-text-cyan mx-2"
          >
            {titles[titleIndex]}
          </motion.span>
        </h2>
        
        <p className="mt-8 max-w-xl text-gray-400 font-[family-name:var(--font-inter)] mx-8 text-center drop-shadow-md backdrop-blur-sm p-4 rounded-xl bg-black/10">
          Building intelligent, secure and scalable cyber-physical systems for real-world Industry 4.0 and smart mobility applications.
        </p>

        <motion.div 
          className="mt-12 flex gap-6 pointer-events-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <a href="#projects" className="px-8 py-3 bg-black/50 backdrop-blur-md neon-border-cyan text-[#00f5ff] hover:bg-[#00f5ff]/20 font-[family-name:var(--font-jetbrains)] uppercase tracking-wider transition-all">
            Init Sequence
          </a>
          <a href="/documents/Nischal_CV.pdf" target="_blank" className="px-8 py-3 bg-[#7B2FFF]/80 backdrop-blur-md border border-[#7B2FFF] text-white hover:bg-[#7B2FFF] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(123,47,255,0.4)]">
            Extract Data
          </a>
        </motion.div>
      </div>

      {/* Web3 Status Terminal */}
      <div className="absolute bottom-8 left-8 z-20 hidden md:block pointer-events-auto">
        <div className="flex flex-col gap-1 text-[10px] sm:text-xs font-[family-name:var(--font-jetbrains)] bg-black/60 backdrop-blur-md p-4 border border-[#00f5ff]/30 rounded">
          <p className="text-gray-500">// SYS_DIAGNOSTICS_RUNNING</p>
          <div className="flex items-center gap-2 mt-1">
            <div className={`w-2 h-2 rounded-full shadow-[0_0_8px_currentColor] ${web3Address ? "bg-green-500 text-green-500 animate-pulse" : "bg-red-500 text-red-500"}`}></div>
            <span className={web3Address ? "text-green-400" : "text-red-500"}>
              WEB3_NODE: {web3Address ? `SECURE_LINK_ESTABLISHED` : "OFFLINE"}
            </span>
          </div>
          {web3Address ? (
            <p className="text-[#00f5ff] mt-2 max-w-[200px] truncate" title={web3Address}>
              <span className="text-gray-500">PUB_KEY:</span><br/> {web3Address}
            </p>
          ) : (
            <p className="text-gray-600 mt-2">Awaiting wallet connection...</p>
          )}
        </div>
      </div>
    </section>
  );
}
