"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSectionTracker } from "../hooks/useSectionTracker";

export default function Experience() {
  const ref = useSectionTracker("Experience");
  const [experiences, setExperiences] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/experience")
       .then(res => res.json())
       .then(data => setExperiences(data))
       .catch(e => console.error(e));
  }, []);

  return (
    <section ref={ref} id="experience" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-syne text-4xl outline-text font-bold mb-16 text-center"
      >
        SYSTEM_EXPERIENCE
      </motion.h2>

      <div className="relative border-l-2 border-electricCyan ml-4 md:ml-1/2">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp._id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="mb-10 ml-8 relative"
          >
            <span className="absolute -left-11 top-1 w-5 h-5 bg-darkBg border-2 border-electricCyan rounded-full shadow-neonCyan"></span>
            
            <div className="glassmorphism p-6 rounded-xl neon-border-violet inline-block w-full">
              <span className="font-jetbrains text-sm text-neonViolet mb-2 block">{exp.startDate} - {exp.endDate || "Present"}</span>
              <div className="flex items-center gap-4 mb-2">
                 {exp.logoUrl && <img src={exp.logoUrl} className="w-8 h-8 object-contain" alt="Logo" />}
                 <h3 className="font-orbitron text-xl font-bold text-white mb-1">{exp.role}</h3>
              </div>
              <h4 className="font-inter text-gray-400 mb-4">{exp.company}</h4>
              <p className="font-inter text-gray-300 mb-6">{exp.description}</p>
            </div>
          </motion.div>
        ))}
        {experiences.length === 0 && <p className="ml-8 text-gray-500 font-jetbrains text-sm">NO_DATA_FOUND</p>}
      </div>
    </section>
  );
}
