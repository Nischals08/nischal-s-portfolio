"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, ShieldCheck, Trophy } from "lucide-react";

export default function Education() {
  const [education, setEducation] = useState<any[]>([
    {
      degree: "B.E In Electronics & Communication Engineering",
      institution: "PES Institute of Technology and Management, Shivamogga",
      field: "Affiliated to Visvesvaraya Technology University",
      years: "2021 - 2025"
    },
    {
      degree: "PUC in Computer Science (PCMC)",
      institution: "Arvind PU college, Kunigal, Tumakuru",
      field: "State board (Dept of Pre-University Education)",
      years: "2019 - 2021"
    },
    {
      degree: "10th",
      institution: "Amrita Vidyalayam, Bengaluru",
      field: "Central Board of Secondary Education (CBSE)",
      years: "2007 - 2019"
    }
  ]);

  const [functionalCerts, setFunctionalCerts] = useState<any[]>([
    { name: "Google Cybersecurity Professional Certificate", pdfBase64: "/documents/GoogleCybersecurityCertificate_Badge20240809-6-zbcahz.pdf" },
    { name: "Industry 4.0 & IIoT", pdfBase64: "/documents/Introduction to Industry 4.0 and Industrial Internet of Things.pdf" }
  ]);

  const [nonFunctionalCerts, setNonFunctionalCerts] = useState<any[]>([
    { name: "Forage Virtual Experience Program", pdfBase64: "/documents/forage.pdf" },
    { name: "VTU Football Championship", pdfBase64: "/documents/Foot ball vtu.pdf" }
  ]);

  useEffect(() => {
    const fetchLocalData = () => {
      try {
        const eduStored = localStorage.getItem("portfolio_education");
        if (eduStored) {
          const parsed = JSON.parse(eduStored);
          if (Array.isArray(parsed) && parsed.length > 0) setEducation(parsed);
        }
        
        const certsStored = localStorage.getItem("portfolio_certifications");
        if (certsStored) {
          const parsedCerts = JSON.parse(certsStored);
          if (Array.isArray(parsedCerts) && parsedCerts.length > 0) {
            setFunctionalCerts(parsedCerts.filter((c: any) => c.type === "Functional"));
            setNonFunctionalCerts(parsedCerts.filter((c: any) => c.type === "Non-Functional"));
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
    <>
      {/* Education Section */}
      <section id="education" className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#ededed]">
            <span className="neon-text-violet">Education</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glassmorphism p-8 rounded-xl border-t border-[#7B2FFF]/30 relative"
          >
            <div className="flex items-center gap-4 mb-8 border-b border-gray-800 pb-4">
              <GraduationCap className="text-[#7B2FFF] w-8 h-8" />
              <h3 className="text-2xl font-[family-name:var(--font-orbitron)] font-bold text-[#ededed]">Academia History</h3>
            </div>
            
            {education.map((edu, index) => (
              <div key={index} className={`relative pl-6 border-l border-[#7B2FFF]/20 ${index > 0 ? "mt-12" : ""}`}>
                 <div className={`absolute w-3 h-3 rounded-full ${index === 0 ? "bg-[#7B2FFF]" : "bg-gray-500"} -left-[6px] top-2`}></div>
                 <h4 className="text-[#00f5ff] font-bold font-[family-name:var(--font-syne)] text-xl">{edu.degree}</h4>
                 <p className="text-gray-400 font-[family-name:var(--font-inter)] text-md mb-1">{edu.institution}</p>
                 {edu.field && <p className="text-gray-500 font-[family-name:var(--font-inter)] text-sm mb-2">{edu.field}</p>}
                 {edu.years && <span className="text-sm text-[#7B2FFF] font-[family-name:var(--font-jetbrains)] bg-[#7B2FFF]/10 px-3 py-1 rounded inline-block mt-1">{edu.years}</span>}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-[family-name:var(--font-syne)] uppercase font-bold text-[#ededed]">
            <span className="neon-text-cyan">Certifications</span>
          </h2>
        </motion.div>

        {/* Functional Certifications */}
        {functionalCerts.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <ShieldCheck className="text-[#00f5ff] w-6 h-6" />
              <h3 className="text-2xl font-[family-name:var(--font-orbitron)] text-[#ededed]">Functional & Technical</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {functionalCerts.map((cert, index) => (
                <motion.a 
                  key={index}
                  href={cert.pdfBase64 || cert.link || "#"}
                  target="_blank"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="glassmorphism p-5 rounded-lg flex items-start gap-3 hover:border-[#00f5ff]/50 transition-colors group cursor-pointer"
                >
                  <Award className="text-[#00f5ff] w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-[#ededed] font-[family-name:var(--font-inter)] font-semibold text-sm group-hover:text-[#00f5ff] transition-colors">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-gray-500 font-[family-name:var(--font-jetbrains)] mt-2">VERIFIED</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {/* Non-Functional Certifications */}
        {nonFunctionalCerts.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="text-[#7B2FFF] w-6 h-6" />
              <h3 className="text-2xl font-[family-name:var(--font-orbitron)] text-[#ededed]">Extra-Curricular & Non-Functional</h3>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nonFunctionalCerts.map((cert, index) => (
                <motion.a 
                  key={index}
                  href={cert.pdfBase64 || cert.link || "#"}
                  target="_blank"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="glassmorphism p-5 rounded-lg flex items-start gap-3 hover:border-[#7B2FFF]/50 transition-colors group cursor-pointer"
                >
                  <Award className="text-[#7B2FFF] w-5 h-5 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-[#ededed] font-[family-name:var(--font-inter)] font-semibold text-sm group-hover:text-white transition-colors">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-gray-500 font-[family-name:var(--font-jetbrains)] mt-2">VERIFIED</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
