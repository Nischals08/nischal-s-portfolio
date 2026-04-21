"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

export default function Projects() {
  const initialProjects = [
    {
      title: "AI-Powered Network Intrusion Detection System",
      category: "Network Security & AI",
      description: "Developed ML models using TensorFlow and XGBoost to detect DoS, DDoS and Port Scanning attacks with 95% detection accuracy.",
      tags: ["Python", "TensorFlow", "XGBoost", "Networking"],
      github: "#",
      liveUrl: ""
    },
    {
      title: "Automated Test Equipment (ATE)",
      category: "Embedded Systems",
      description: "Designed embedded hardware-software automated testing system using Arduino Mega and Raspberry Pi for defense electronics validation.",
      tags: ["Arduino", "Raspberry Pi", "C++", "Python"],
      github: "#",
      liveUrl: ""
    }
  ];

  const [projects, setProjects] = useState<any[]>(initialProjects);

  useEffect(() => {
    const fetchLocalData = () => {
      try {
        const stored = localStorage.getItem("portfolio_projects");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProjects(parsed);
          }
        }
      } catch (e) {}
    };
    fetchLocalData();
    window.addEventListener("portfolio_updated", fetchLocalData as EventListener);
    window.addEventListener("storage", fetchLocalData);
    return () => {
      window.removeEventListener("portfolio_updated", fetchLocalData as EventListener);
      window.removeEventListener("storage", fetchLocalData);
    };
  }, []);

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#ededed]">
          <span className="neon-text-cyan">Projects</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <SpotlightCard className="h-full p-8 hover:border-[#00f5ff]/50">
              <div className="relative z-10 flex flex-col h-full">
                <span className="text-xs text-[#7B2FFF] mb-3 font-[family-name:var(--font-jetbrains)] uppercase tracking-wider">{project.category}</span>
                <h3 className="text-2xl font-[family-name:var(--font-orbitron)] font-bold text-[#ededed] mb-4 group-hover:text-[#00f5ff] transition-colors">{project.title}</h3>
                <p className="text-sm text-gray-400 font-[family-name:var(--font-inter)] mb-8 flex-grow">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {(project.tags || []).map((tag: string) => (
                    <span key={tag} className="text-xs font-[family-name:var(--font-jetbrains)] bg-[#111]/80 px-2 py-1 text-cyan-300 border border-cyan-800 rounded-sm">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <a href={project.github || "#"} className="text-[#00f5ff] font-[family-name:var(--font-jetbrains)] hover:text-white transition-colors relative z-20">
                    [GH]
                  </a>
                  <a href={project.liveUrl || "#"} className="text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] hover:text-white transition-colors relative z-20">
                    [LINK]
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
