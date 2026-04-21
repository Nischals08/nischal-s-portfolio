"use client";

import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";

const services = [
  {
    title: "Cybersecurity & Edge AI",
    description: "Designing zero-trust architectures and deploying lightweight AI models directly to IoT and edge devices for real-time inference.",
    icon: "🛡️",
  },
  {
    title: "Blockchain Integration",
    description: "Implementing secure smart contracts and Web3 authentication protocols to verify cryptographic identity in modern applications.",
    icon: "⛓️",
  },
  {
    title: "Full-Stack Architecture",
    description: "Building resilient and highly scalable backend architectures using Node.js, Next.js, and modern databases like PostgreSQL and MongoDB.",
    icon: "🌐",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold font-[family-name:var(--font-orbitron)] text-[#00f5ff] mb-12 text-center tracking-wider"
        >
          My Services
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <SpotlightCard className="h-full p-8 hover:border-[#00f5ff]/40 group">
                <div className="text-5xl mb-6 relative z-10 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-white mb-4 relative z-10">{service.title}</h3>
                <p className="text-gray-400 font-[family-name:var(--font-inter)] leading-relaxed relative z-10">
                  {service.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
