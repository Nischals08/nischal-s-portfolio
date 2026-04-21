"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useSectionTracker } from "../hooks/useSectionTracker";

const skills = [
  { name: "C / C++", level: 90 },
  { name: "Python", level: 85 },
  { name: "Embedded C", level: 80 },
  { name: "TensorFlow / PyTorch", level: 75 },
  { name: "MQTT / HTTP", level: 85 },
];

export default function About() {
  const ref = useSectionTracker("About");
  const [data, setData] = useState<any>(null);

  useEffect(() => {
     fetch("http://localhost:5000/api/about")
       .then(res => res.json())
       .then(json => {
          if (json && json.length > 0) setData(json[0]);
       })
       .catch(e => console.error(e));
  }, []);

  if (!data) return null; // Or a loading skeleton

  return (
    <section ref={ref} id="about" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start"
        >
          <div className="relative w-64 h-64 rounded-full overflow-hidden border-2 border-neonViolet shadow-neonViolet mb-8">
            <img 
              src={data.profilePictureUrl || "/nischal.jpg"} 
              alt={data.name || "Nischal S"} 
              className="object-cover w-full h-full"
              onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/250' }}
            />
          </div>
          <h2 className="font-syne text-4xl font-bold mb-4">ABOUT_{data.name ? data.name.split(' ')[0].toUpperCase() : 'ME'}</h2>
          <p className="font-inter text-gray-300 leading-relaxed whitespace-pre-wrap">
            {data.bio}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glassmorphism p-8 rounded-xl border border-neonCyan"
        >
          <h3 className="font-syne text-2xl font-bold mb-6 text-electricCyan">TECHNICAL_SKILL_MATRIX</h3>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between font-jetbrains text-sm mb-2">
                  <span>{skill.name}</span>
                  <span className="text-electricCyan">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-electricCyan shadow-neonCyan"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
