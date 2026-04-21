"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSectionTracker } from "../hooks/useSectionTracker";

export default function Projects() {
  const ref = useSectionTracker("Projects");
  const [projects, setProjects] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
       .then(res => res.json())
       .then(data => setProjects(data))
       .catch(e => console.error(e));
  }, []);

  if (projects.length === 0) return null;

  return (
    <section ref={ref} id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-syne text-4xl font-bold mb-16 text-center text-white"
      >
        DEPLOYMENTS
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((proj, i) => (
          <motion.div
            key={proj._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glassmorphism rounded-lg group hover:neon-border-cyan transition-all overflow-hidden flex flex-col"
          >
            {proj.thumbnailUrl && (
               <div className="h-40 w-full overflow-hidden border-b border-white/10">
                  <img src={proj.thumbnailUrl} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
               </div>
            )}
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className="font-jetbrains text-xs text-electricCyan uppercase">Project</span>
                <div className="flex gap-2">
                   {proj.githubLink && (
                       <a href={proj.githubLink} target="_blank" className="font-jetbrains text-gray-400 hover:text-white transition-colors">[GH]</a>
                   )}
                   {proj.liveLink && (
                       <a href={proj.liveLink} target="_blank" className="font-jetbrains text-gray-400 hover:text-white transition-colors">[LIVE]</a>
                   )}
                </div>
              </div>
              
              <h3 className="font-orbitron font-bold text-xl mb-3 text-white group-hover:neon-text-cyan transition-all">
                {proj.title}
              </h3>
              
              <p className="font-inter text-gray-400 text-sm mb-6 flex-1">
                {proj.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {proj.techStack && proj.techStack.map((tag: string) => (
                  <span key={tag} className="font-jetbrains text-xs bg-darkBg border border-gray-700 px-2 py-1 text-gray-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
