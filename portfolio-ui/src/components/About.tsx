"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function About() {
  const [aboutData, setAboutData] = useState({
    text: "I am an Electronics and Communication Engineer with strong interests in Secure Edge AI, Cyber-Physical Systems, and Industrial IoT Security. My work integrates machine learning, embedded firmware, and secure communication to develop intelligent autonomous systems."
  });
  const [profileImg, setProfileImg] = useState("/image/nischal.jpg");

  useEffect(() => {
    const fetchLocalData = () => {
      try {
        const aboutStored = localStorage.getItem("portfolio_about");
        if (aboutStored) {
          const parsed = JSON.parse(aboutStored);
          if (parsed.text) setAboutData({ text: parsed.text });
        }
        
        const profileStored = localStorage.getItem("portfolio_profile");
        if (profileStored) {
          const parsed = JSON.parse(profileStored);
          if (parsed.profileBase64) setProfileImg(parsed.profileBase64);
        }
      } catch {}
    };
    fetchLocalData();
    window.addEventListener("portfolio_updated", fetchLocalData);
    window.addEventListener("storage", fetchLocalData);
    return () => {
      window.removeEventListener("portfolio_updated", fetchLocalData);
      window.removeEventListener("storage", fetchLocalData);
    };
  }, []);

  return (
    <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center text-center max-w-3xl mx-auto glassmorphism p-12 rounded-2xl border border-white/5"
      >
        <div className="relative w-64 h-64 rounded-full p-1 neon-border-violet mb-8 overflow-hidden group border border-[#7B2FFF]/50 flex-shrink-0">
          <img 
            src={profileImg} 
            alt="Nischal"
            className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://via.placeholder.com/256/1a1a1a/7B2FFF?text=NS";
            }}
          />
        </div>
        
        <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold mb-6 text-[#ededed]">
          About <span className="neon-text-violet">Me</span>
        </h2>
        
        <p className="text-gray-300 font-[family-name:var(--font-inter)] leading-relaxed whitespace-pre-wrap text-lg">
          {aboutData.text}
        </p>
      </motion.div>
    </section>
  );
}
