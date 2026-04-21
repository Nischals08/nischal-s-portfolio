"use client";
import { useState } from "react";
import { useSectionTracker } from "../hooks/useSectionTracker";


export default function Contact() {
  const ref = useSectionTracker("Contact");
  const [formData, setFormData] = useState({ name: "", email: "", message: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "", phone: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section ref={ref} id="contact" className="py-24 px-6 max-w-7xl mx-auto mb-20">
      <div className="glassmorphism rounded-2xl p-8 md:p-12 neon-border-cyan grid md:grid-cols-2 gap-12">
        
        <div>
          <h2 className="font-syne text-4xl font-bold mb-6 text-white delay-100">ESTABLISH_LINK</h2>
          <p className="font-inter text-gray-400 mb-8">
            Open for opportunities, collaborations, and discussions on Secure Edge AI, IoT, and embedded systems.
          </p>

          <div className="space-y-6 font-jetbrains text-sm">
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=nischals.shiva@gmail.com" 
              target="_blank" 
              className="flex items-center gap-4 text-gray-300 hover:text-electricCyan transition-colors"
            >
              <span className="text-neonViolet">[EMAIL]</span> nischals.shiva@gmail.com
            </a>
            
            <a 
              href="https://wa.me/+916363405455" 
              target="_blank" 
              className="flex items-center gap-4 text-gray-300 hover:text-electricCyan transition-colors"
            >
              <span className="text-neonViolet">[WA]</span> +91 6363405455
            </a>

            <a 
              href="https://www.linkedin.com/in/nischal-s" 
              target="_blank" 
              className="flex items-center gap-4 text-gray-300 hover:text-electricCyan transition-colors"
            >
              <span className="text-neonViolet">[LINKEDIN]</span> in/nischal-s
            </a>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input 
                type="text" 
                placeholder="Name" 
                required
                className="w-full bg-black/50 border border-gray-700 rounded p-3 text-white font-inter focus:outline-none focus:border-electricCyan transition-colors"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder="Email" 
                required
                className="w-full bg-black/50 border border-gray-700 rounded p-3 text-white font-inter focus:outline-none focus:border-electricCyan transition-colors"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Phone (Optional)" 
                className="w-full bg-black/50 border border-gray-700 rounded p-3 text-white font-inter focus:outline-none focus:border-electricCyan transition-colors"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div>
              <textarea 
                placeholder="Message" 
                required
                rows={4}
                className="w-full bg-black/50 border border-gray-700 rounded p-3 text-white font-inter focus:outline-none focus:border-electricCyan transition-colors resize-none"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>
            <button 
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-neonViolet/20 border border-neonViolet text-white font-orbitron py-3 rounded hover:bg-neonViolet hover:shadow-neonViolet transition-all disabled:opacity-50"
            >
              {status === "loading" ? "TRANSMITTING..." : "SEND_MESSAGE"}
            </button>

            {status === "success" && <p className="text-green-400 font-jetbrains text-sm mt-4">Payload delivered successfully.</p>}
            {status === "error" && <p className="text-red-400 font-jetbrains text-sm mt-4">Transmission failed. Try direct contact.</p>}
          </form>
        </div>

      </div>
    </section>
  );
}
