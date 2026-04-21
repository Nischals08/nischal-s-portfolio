"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { useSectionTracker, trackDownload } from "../hooks/useSectionTracker";

export default function Education() {
  const ref = useSectionTracker("Education/Certifications");
  const [educationData, setEducationData] = useState<any[]>([]);
  const [certData, setCertData] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/education")
       .then(res => res.json())
       .then(data => setEducationData(data))
       .catch(e => console.error(e));

    fetch("http://localhost:5000/api/certificates")
       .then(res => res.json())
       .then(data => setCertData(data))
       .catch(e => console.error(e));
  }, []);

  return (
    <section ref={ref} id="education" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-syne text-4xl font-bold mb-16 text-center text-white"
      >
        TRAINING_LOG
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Education Left Side */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-8">
            <GraduationCap className="text-neonViolet w-8 h-8" />
            <h3 className="font-orbitron font-bold text-2xl text-white">ACADEMIC</h3>
          </div>

          <div className="space-y-6">
            {educationData.map(edu => (
              <div key={edu._id} className="glassmorphism p-6 rounded-lg border border-white/5 hover:border-neonViolet transition-colors relative pl-16">
                {edu.logoUrl && (
                  <img src={edu.logoUrl} className="absolute left-4 top-6 w-8 h-8 object-contain" alt="Logo"/>
                )}
                <h4 className="font-syne font-bold text-xl mb-1">{edu.degree}</h4>
                <p className="font-jetbrains text-xs text-electricCyan mb-2">{edu.institution} | {edu.startYear} - {edu.endYear || "Present"}</p>
                <p className="font-inter text-sm text-gray-300">
                  {edu.description}
                </p>
              </div>
            ))}
            {educationData.length === 0 && <p className="text-gray-500 font-jetbrains text-sm">NO_DATA_FOUND</p>}
          </div>
        </motion.div>

        {/* Certifications Right Side */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-8">
            <Award className="text-electricCyan w-8 h-8" />
            <h3 className="font-orbitron font-bold text-2xl text-white">CERTIFICATIONS</h3>
          </div>

          <div className="grid gap-4">
            {certData.map((cert) => (
              <a 
                key={cert._id} 
                href={cert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDownload(`Certificate: ${cert.name}`, 'research')}
                className="group flex items-center justify-between glassmorphism p-4 rounded border border-white/5 hover:border-electricCyan transition-all"
              >
                <div>
                  <span className="font-inter text-sm text-gray-300 group-hover:text-white transition-colors block">
                    {cert.name}
                  </span>
                  <span className="font-jetbrains text-[10px] text-gray-500 block">
                    {cert.issuingOrganization}
                  </span>
                </div>
                <span className="font-jetbrains text-xs text-electricCyan opacity-0 group-hover:opacity-100 transition-opacity">
                  [VIEW]
                </span>
              </a>
            ))}
            {certData.length === 0 && <p className="text-gray-500 font-jetbrains text-sm">NO_DATA_FOUND</p>}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
