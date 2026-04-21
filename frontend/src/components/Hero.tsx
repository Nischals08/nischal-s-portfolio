"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { trackDownload } from "../hooks/useSectionTracker";

const roles = [
  "Secure Edge AI Developer",
  "Embedded Systems Engineer",
  "Cybersecurity Enthusiast",
  "Industry 4.0 Innovator"
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    fetch("http://localhost:5000/api/resume")
      .then(res => res.json())
      .then(data => {
         if (data.length > 0 && data[0].isVisible) {
            setResumeUrl(data[0].fileUrl);
         }
      })
      .catch(e => console.error(e));

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="z-10 flex flex-col items-center gap-6 px-4 text-center">
        <motion.h1 
          className="font-orbitron text-5xl md:text-8xl font-black text-white glitch"
          data-text="HELLO_WORLD"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          HELLO_WORLD
        </motion.h1>

        <motion.div 
          className="font-jetbrains text-electricCyan text-lg md:text-2xl h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          {roles[roleIndex]}
        </motion.div>

        <motion.p
          className="font-inter text-gray-400 max-w-2xl mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Building intelligent, secure and scalable cyber-physical systems for real-world Industry 4.0 and smart mobility applications.
        </motion.p>

        {resumeUrl && (
           <motion.a 
             href={resumeUrl}
             target="_blank"
             onClick={() => trackDownload("Main Resume", "resume")}
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1 }}
             className="mt-6 border border-neonViolet hover:bg-neonViolet pb-3 pt-3 px-8 text-white font-jetbrains text-sm hover:shadow-[0_0_15px_#7B2FFF] transition-all"
           >
             [ DOWNLOAD_RESUME ]
           </motion.a>
        )}
      </div>
      
      <div className="absolute bottom-10 animate-bounce text-neonViolet">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
