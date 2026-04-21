"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSectionTracker, trackDownload } from "../hooks/useSectionTracker";
import { BookOpen } from "lucide-react";

export default function Research() {
  const ref = useSectionTracker("Research");
  const [research, setResearch] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/research")
       .then(res => res.json())
       .then(data => setResearch(data))
       .catch(e => console.error(e));
  }, []);

  if (research.length === 0) return null;

  return (
    <section ref={ref} id="research" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-syne text-4xl font-bold mb-16 text-center text-white"
      >
        RESEARCH_LOGS
      </motion.h2>

      <div className="space-y-8">
        {research.map((pub, i) => (
          <motion.div
            key={pub._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glassmorphism p-8 rounded border border-white/5 hover:border-yellow-500/50 transition-colors flex flex-col md:flex-row gap-6 relative"
          >
             <div className="hidden md:flex items-start justify-center pt-2 text-yellow-500">
                <BookOpen size={40} />
             </div>
             
             <div className="flex-1">
                <h3 className="font-orbitron text-xl font-bold text-white mb-2">{pub.title}</h3>
                <p className="font-jetbrains text-xs text-yellow-500 mb-4">{pub.journalOrConference} | {pub.publicationDate}</p>
                <p className="font-inter text-gray-300 text-sm mb-6 max-w-4xl">{pub.abstract}</p>
                
                <div className="flex gap-4">
                   {pub.paperUrl && (
                      <a 
                         href={pub.paperUrl} 
                         target="_blank" 
                         onClick={() => trackDownload(`Research: ${pub.title}`, 'research')}
                         className="border border-yellow-500 text-yellow-500 px-4 py-2 text-xs font-jetbrains hover:bg-yellow-500/20"
                      >
                         DOWNLOAD_PDF
                      </a>
                   )}
                   {pub.publicationLink && (
                      <a 
                         href={pub.publicationLink} 
                         target="_blank"
                         className="border border-gray-600 text-gray-300 px-4 py-2 text-xs font-jetbrains hover:bg-white/10"
                      >
                         EXTERNAL_LINK
                      </a>
                   )}
                </div>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
