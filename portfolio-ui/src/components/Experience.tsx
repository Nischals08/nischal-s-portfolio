"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  const initialExperiences = [
    {
      role: "Project Coordinator",
      company: "Vidyavahini First Grade & PG College",
      duration: "April 6, 2026 - Present",
      description: "Coordinating interdisciplinary projects, managing academic initiatives, and overseeing developmental workflows.",
    },
    {
      role: "GAPP Trainee",
      company: "Bharat Electronics Limited",
      duration: "2025 - 2026",
      description: "Designed and developed an embedded hardware-software Automated Test Equipment (ATE) system using Arduino Mega and Raspberry Pi for defense electronics validation.",
    },
    {
      role: "Embedded System Intern",
      company: "Handshake Networking",
      duration: "2024 - 2025",
      description: "Led a team developing a QMS (Queue Management System) product for Banking, Hospitals, and Hotels using Raspberry Pi, Pi Pico, ESP32, and LoRa technology.",
    }
  ];

  const [experiences, setExperiences] = useState<any[]>(initialExperiences);

  useEffect(() => {
    const fetchLocalData = () => {
      try {
        const stored = localStorage.getItem("portfolio_experience");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setExperiences(parsed);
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

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#ededed]">
          <span className="neon-text-violet">Experience</span>
        </h2>
      </motion.div>

      <div className="relative border-l-2 border-[#00f5ff]/30 pl-8 ml-4 md:ml-0 md:pl-0 md:border-none">
        
        {/* Hidden vertical line for larger screens */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[2px] bg-[#00f5ff]/30 -translate-x-1/2"></div>
        
        {experiences.map((exp, index) => {
          const isRightSide = index % 2 === 0;

          return (
            <div key={index} className={`relative mb-16 md:flex md:justify-between md:items-center w-full ${isRightSide ? "md:flex-row-reverse" : "md:flex-row"}`}>
              
              {/* Timeline Dot */}
              <div className="absolute -left-[41px] md:left-1/2 md:-translate-x-1/2 top-0 w-4 h-4 rounded-full bg-[#00f5ff] neon-border-cyan z-10 hidden md:block"></div>
              
              {/* Box Container */}
              <motion.div 
                initial={{ opacity: 0, x: isRightSide ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`w-full md:w-5/12 ${isRightSide ? "md:text-left" : "md:text-right"}`}
              >
                <SpotlightCard className="p-6">
                  <div className={`flex flex-col relative z-10 ${isRightSide ? "md:items-start" : "md:items-end"}`}>
                    <span className="text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] text-sm mb-2">{exp.duration || `${exp.startDate} - ${exp.endDate}`}</span>
                    <h3 className="text-xl font-[family-name:var(--font-orbitron)] font-bold text-[#00f5ff]">{exp.role}</h3>
                    <h4 className="text-gray-300 font-semibold mb-1">{exp.company}</h4>
                    {exp.location && <p className="text-xs text-gray-500 mb-4">{exp.location}</p>}
                    <p className="text-sm text-gray-400 font-[family-name:var(--font-inter)] mb-6 whitespace-pre-wrap">{exp.description}</p>
                    
                    {exp.skills && exp.skills.length > 0 && (
                      <div className={`flex flex-wrap gap-2 ${isRightSide ? "justify-start" : "md:justify-end"}`}>
                        {exp.skills.map((skill: string) => (
                          <span key={skill} className="text-xs px-2 py-1 border border-[#7B2FFF]/50 text-[#7B2FFF] bg-[#7B2FFF]/10 rounded font-[family-name:var(--font-jetbrains)]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>

              {/* Spacer for empty side */}
              <div className="hidden md:block w-5/12"></div>
            </div>
          );
        })}

      </div>
    </section>
  );
}
