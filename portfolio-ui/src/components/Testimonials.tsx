"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Dr. Elena Rostova",
    role: "Lead VR Researcher",
    content: "Nischal's integration of web3 protocols into our edge-computing platform was nothing short of revolutionary. Extremely professional and sharp.",
  },
  {
    name: "James Harkin",
    role: "CTO, FutureNet Solutions",
    content: "The backend infrastructure built by Nischal scaled effortlessly when our traffic spiked 10x. Highly recommend his architecture skills.",
  },
  {
    name: "Sarah Chen",
    role: "Product Manager",
    content: "An absolute pleasure to work with. He turned our vague requirements into a stunning, responsive, and deeply technical Next.js interface.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 relative z-10 bg-black/40 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold font-[family-name:var(--font-orbitron)] text-[#00f5ff] mb-12 text-center tracking-wider"
        >
          Testimonials
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glassmorphism p-8 rounded-xl border border-white/10 hover:shadow-[0_0_30px_rgba(0,245,255,0.15)] transition-all duration-300 relative"
            >
              <div className="text-[#00f5ff] text-4xl font-serif mb-4">&quot;</div>
              <p className="text-gray-300 font-[family-name:var(--font-inter)] leading-relaxed mb-6 italic">
                {testimonial.content}
              </p>
              <div className="mt-auto">
                <h4 className="text-white font-bold font-[family-name:var(--font-orbitron)]">{testimonial.name}</h4>
                <p className="text-[#00f5ff] text-sm font-[family-name:var(--font-jetbrains)]">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
