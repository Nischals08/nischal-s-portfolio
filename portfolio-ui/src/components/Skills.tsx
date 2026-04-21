"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const [skillsData, setSkillsData] = useState([
    {
      category: "Programming",
      items: ["C/C++", "Python", "Embedded C"]
    },
    {
      category: "Cloud & Connectivity",
      items: ["Cloud APIs", "MQTT, HTTP / CoAP", "LwIP, basic TCP / UDP networking"]
    },
    {
      category: "Protocols & Interfaces",
      items: ["UART, SPI, I²C", "LoRa and long-range wireless links"]
    },
    {
      category: "Embedded Platforms",
      items: ["Raspberry Pi, Arduino, ATmega2560", "RTOS / FreeRTOS based systems"]
    },
    {
      category: "Machine & Deep Learning",
      items: ["TensorFlow, PyTorch", "Scikit-Learn"]
    },
    {
      category: "Security & Networking Tools",
      items: ["Wireshark, Nmap, Scapy", "Basic DevOps awareness"]
    },
    {
      category: "Virtualization & Tooling",
      items: ["VMware, VirtualBox", "Git, VS Code"]
    },
    {
      category: "PCB Design",
      items: ["Zuken Enterprise (CR8000)"]
    }
  ]);

  useEffect(() => {
    const fetchLocalData = () => {
      try {
        const skillsStored = localStorage.getItem("portfolio_skills");
        if (skillsStored) {
          const parsed = JSON.parse(skillsStored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setSkillsData(parsed);
          }
        } else {
          // Fallback migration logic: check old about payload
          const aboutStored = localStorage.getItem("portfolio_about");
          if (aboutStored) {
            const parsedAbout = JSON.parse(aboutStored);
            if (parsedAbout.skills && Array.isArray(parsedAbout.skills) && parsedAbout.skills.length > 0) {
               // Must ignore old {name, level} legacy
               if (parsedAbout.skills[0].name === undefined) {
                 setSkillsData(parsedAbout.skills);
               }
            }
          }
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
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto relative z-10 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col w-full"
      >
        <div className="text-center mb-16">
          <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#ededed]">
            Technical <span className="neon-text-cyan">Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
          {skillsData.map((skillCat: any, index: number) => (
            <div 
              key={index} 
              className="bg-black/60 p-6 rounded-xl border border-white/5 hover:border-[#00f5ff]/30 hover:shadow-[0_0_20px_rgba(0,245,255,0.1)] transition-all duration-300 relative group overflow-hidden"
             >
               <div className="absolute inset-0 bg-gradient-to-br from-[#00f5ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <h4 className="text-[#00f5ff] font-[family-name:var(--font-jetbrains)] uppercase tracking-widest font-bold mb-4 text-[13px] border-b border-white/10 pb-2 relative z-10">
                 {skillCat.category}
               </h4>
               <ul className="list-disc list-inside text-gray-300 font-[family-name:var(--font-inter)] text-[14px] space-y-2 relative z-10">
                 {(skillCat.items || []).map((item: string, i: number) => (
                   <li key={i} className="pl-1 marker:text-[#00f5ff]">
                     <span className="-ml-1">{item}</span>
                   </li>
                 ))}
               </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
