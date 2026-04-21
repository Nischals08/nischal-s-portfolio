"use client";

import { useState, useEffect, ChangeEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, Trash2, Rocket, CheckCircle, LayoutDashboard, User, Briefcase, GraduationCap, Award, Mail, Image as ImageIcon, Cpu } from "lucide-react";

type Toast = { id: number; message: string; type: "success" | "error" };

const FALLBACKS = {
  home: { headline: "HELLO_WORLD", subheading: "I build Secure Edge AI", bgBase64: "" },
  about: { 
    text: "I am an Electronics and Communication Engineer with strong interests in Secure Edge AI, Cyber-Physical Systems, and Industrial IoT Security. My work integrates machine learning, embedded firmware, and secure communication to develop intelligent autonomous systems.", 
  },
  skills: [
    {
      category: "Programming",
      items: ["C/C++", "Python", "Embedded C"]
    },
    {
      category: "Cloud & Connectivity",
      items: ["Cloud APIs", "MQTT, HTTP / CoAP", "LwIP, basic TCP / UDP networking"]
    },
    {
      category: "Protocols & Interfaces",
      items: ["UART, SPI, I²C", "LoRa and long-range wireless links"]
    },
    {
      category: "Embedded Platforms",
      items: ["Raspberry Pi, Arduino, ATmega2560", "RTOS / FreeRTOS based systems"]
    },
    {
      category: "Machine & Deep Learning",
      items: ["TensorFlow, PyTorch", "Scikit-Learn"]
    },
    {
      category: "Security & Networking Tools",
      items: ["Wireshark, Nmap, Scapy", "Basic DevOps awareness"]
    },
    {
      category: "Virtualization & Tooling",
      items: ["VMware, VirtualBox", "Git, VS Code"]
    },
    {
      category: "PCB Design",
      items: ["Zuken Enterprise (CR8000)"]
    }
  ],
  profile: { name: "Nischal S", role: "Secure Edge AI", profileBase64: "/image/nischal.jpg" },
  experience: [
    {
      role: "Project Coordinator",
      company: "Vidyavahini First Grade & PG College",
      location: "On-site",
      duration: "April 6, 2026 - Present",
      description: "Coordinating interdisciplinary projects, managing academic initiatives, and overseeing developmental workflows.",
      skills: ["Project Management", "Coordination", "Leadership"],
    },
    {
      role: "GAPP Trainee",
      company: "Bharat Electronics Limited",
      location: "Bengaluru, India",
      duration: "2025 - 2026",
      description: "Designed and developed an embedded hardware-software Automated Test Equipment (ATE) system using Arduino Mega and Raspberry Pi for defense electronics validation.",
      skills: ["C++", "Arduino", "Raspberry Pi", "Validation"],
    },
    {
      role: "Embedded System Intern",
      company: "Handshake Networking",
      location: "Bengaluru, India",
      duration: "2024 - 2025",
      description: "Led a team developing a QMS (Queue Management System) product for Banking, Hospitals, and Hotels using Raspberry Pi, Pi Pico, ESP32, and LoRa technology.",
      skills: ["Raspberry Pi", "ESP32", "LoRa", "QMS"],
    }
  ],
  projects: [
    {
      title: "AI-Powered Network Intrusion Detection System",
      category: "Network Security & AI",
      description: "Developed ML models using TensorFlow and XGBoost to detect DoS, DDoS and Port Scanning attacks with 95% detection accuracy.",
      tags: ["Python", "TensorFlow", "XGBoost", "Networking"],
      github: "#",
      liveUrl: ""
    },
    {
      title: "Automated Test Equipment (ATE)",
      category: "Embedded Systems",
      description: "Designed embedded hardware-software automated testing system using Arduino Mega and Raspberry Pi for defense electronics validation.",
      tags: ["Arduino", "Raspberry Pi", "C++", "Python"],
      github: "#",
      liveUrl: ""
    }
  ],
  education: [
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
  ],
  certifications: [
    { name: "Google Cybersecurity Professional Certificate", type: "Functional", pdfBase64: "/documents/GoogleCybersecurityCertificate_Badge20240809-6-zbcahz.pdf" },
    { name: "Industry 4.0 & IIoT", type: "Functional", pdfBase64: "/documents/Introduction to Industry 4.0 and Industrial Internet of Things.pdf" },
    { name: "Forage Virtual Experience Program", type: "Non-Functional", pdfBase64: "/documents/forage.pdf" },
    { name: "VTU Football Championship", type: "Non-Functional", pdfBase64: "/documents/Foot ball vtu.pdf" },
  ],
  contact: { email: "nischals.shiva@gmail.com", whatsapp: "+91 6363 405 455", linkedin: "https://www.linkedin.com/in/nischal-s", location: "Bengaluru" }
};

export default function LocalCMS() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeTab, setActiveTab] = useState("home");

  // Sections State
  const [home, setHome] = useState(FALLBACKS.home);
  const [about, setAbout] = useState(FALLBACKS.about);
  const [skills, setSkills] = useState(FALLBACKS.skills);
  const [profile, setProfile] = useState(FALLBACKS.profile);
  const [experience, setExperience] = useState(FALLBACKS.experience);
  const [projects, setProjects] = useState(FALLBACKS.projects);
  const [education, setEducation] = useState(FALLBACKS.education);
  const [certifications, setCertifications] = useState(FALLBACKS.certifications);
  const [contact, setContact] = useState(FALLBACKS.contact);

  // Init Data from Local Storage
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const getStore = (key: string, def: any) => {
        const val = localStorage.getItem(key);
        if (!val) return def;
        
        const parsed = JSON.parse(val);
        
        // --- Schema Migrations for Legacy Data ---
        if (key === "portfolio_projects" && Array.isArray(parsed)) {
          return parsed.map((p: any) => ({
            ...p,
            tags: p.tags || (p.techStack ? p.techStack.split(',').map((s: string) => s.trim()) : [])
          }));
        }
        
        // Migrate old skills from about to a dedicated skills state if applicable
        if (key === "portfolio_skills" && val === null) {
          const oldAbout = localStorage.getItem("portfolio_about");
          if (oldAbout) {
            const parsedAbout = JSON.parse(oldAbout);
            if (parsedAbout.skills && parsedAbout.skills.length > 0 && parsedAbout.skills[0].name === undefined) {
              localStorage.setItem("portfolio_skills", JSON.stringify(parsedAbout.skills));
              return parsedAbout.skills; // Return immediately to populate local state
            }
          }
        }

        if (key === "portfolio_experience" && Array.isArray(parsed)) {
          return parsed.map((e: any) => ({
            ...e,
            skills: e.skills || []
          }));
        }
        
        return parsed;
      };
      
      setHome(getStore("portfolio_home", FALLBACKS.home));
      setAbout(getStore("portfolio_about", FALLBACKS.about));
      setSkills(getStore("portfolio_skills", FALLBACKS.skills));
      setProfile(getStore("portfolio_profile", FALLBACKS.profile));
      setExperience(getStore("portfolio_experience", FALLBACKS.experience));
      setProjects(getStore("portfolio_projects", FALLBACKS.projects));
      setEducation(getStore("portfolio_education", FALLBACKS.education));
      setCertifications(getStore("portfolio_certifications", FALLBACKS.certifications));
      setContact(getStore("portfolio_contact", FALLBACKS.contact));
    } catch (e) {
      console.error("Local Storage parsing failed", e);
    }
  }, [isAuthenticated]);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((toast) => toast.id !== id)), 3000);
  };

  const saveData = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
    showToast(`✅ Saved ${key.split('_')[1].toUpperCase()} data!`);
  };

  const toBase64 = (file: File): Promise<string> => new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
  });

  const handlePublish = () => {
    window.dispatchEvent(new Event("portfolio_updated"));
    showToast("🚀 Portfolio Update Instructions broadcasted locally!", "success");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 text-white font-[family-name:var(--font-jetbrains)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-[#050505] to-[#050505]"></div>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="z-10 w-full max-w-sm glassmorphism p-8 rounded-2xl border border-[#00f5ff]/30 text-center">
          <LockKey className="w-12 h-12 mx-auto text-[#00f5ff] mb-4" />
          <h2 className="text-xl font-bold text-cyan-300 mb-6 uppercase tracking-widest">Admin Matrix</h2>
          <input 
            type="password" 
            placeholder="MASTER KEY"
            className="w-full bg-black/50 border border-cyan-800 text-cyan-200 outline-none p-3 mb-6 text-center tracking-widest"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && setIsAuthenticated(true)}
          />
          <button onClick={() => setIsAuthenticated(true)} className="w-full py-3 bg-cyan-500/20 text-cyan-300 border border-cyan-500 hover:bg-cyan-500 hover:text-black transition-all">ENTER CMS</button>
        </motion.div>
      </div>
    );
  }

  const tabs = [
    { id: "home", icon: LayoutDashboard, label: "Home" },
    { id: "about", icon: User, label: "About Me" },
    { id: "skills", icon: Cpu, label: "Technical Skills" },
    { id: "profile", icon: ImageIcon, label: "Profile" },
    { id: "experience", icon: Briefcase, label: "Experience" },
    { id: "projects", icon: Rocket, label: "Projects" },
    { id: "education", icon: GraduationCap, label: "Education" },
    { id: "certifications", icon: Award, label: "Certifications" },
    { id: "contact", icon: Mail, label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 flex overflow-hidden font-[family-name:var(--font-inter)] selection:bg-[#00f5ff]/30">
      
      {/* Toast Overlay */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div key={t.id} initial={{ x: 50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 50, opacity: 0 }} className="px-4 py-3 rounded border font-semibold flex items-center gap-2 bg-[#00f5ff]/10 border-[#00f5ff] text-[#00f5ff]">
              <CheckCircle className="w-5 h-5" /> {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 bg-black/40 flex flex-col h-screen overflow-y-auto">
        <div className="p-6">
          <h1 className="text-xl font-bold font-[family-name:var(--font-orbitron)] text-[#00f5ff] neon-text-cyan uppercase">Portfolio OS</h1>
          <p className="text-xs text-gray-500 mt-2 font-[family-name:var(--font-jetbrains)]">LOCAL_STORAGE_MODE</p>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {tabs.map((t) => (
            <button 
              key={t.id} 
              onClick={() => setActiveTab(t.id)} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded transition-colors text-left font-[family-name:var(--font-jetbrains)] text-sm ${activeTab === t.id ? "bg-[#00f5ff]/10 text-[#00f5ff] border border-[#00f5ff]/30" : "hover:bg-white/5 text-gray-400"}`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-violet-900/10 via-[#050505] to-[#050505] -z-10 pointer-events-none"></div>
        <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} key={activeTab} className="max-w-4xl mx-auto space-y-8 pb-32">
            
            {activeTab === "home" && (
              <Section title="Home Section">
                <Field label="Headline">
                  <input className="input-field" value={home.headline} onChange={e => setHome({...home, headline: e.target.value})} placeholder="HELLO WORLD" />
                </Field>
                <Field label="Subheading">
                  <input className="input-field" value={home.subheading} onChange={e => setHome({...home, subheading: e.target.value})} />
                </Field>
                <SaveBar onSave={() => saveData('portfolio_home', home)} />
              </Section>
            )}

            {activeTab === "about" && (
              <Section title="About Me Section">
                <Field label="About Me Text">
                  <textarea className="input-field h-32" value={about.text} onChange={e => setAbout({...about, text: e.target.value})} />
                </Field>
                <SaveBar onSave={() => saveData('portfolio_about', about)} />
              </Section>
            )}

            {activeTab === "skills" && (
              <Section title="Technical Skills Section">
                <Field label="Skills Matrix (Categories)">
                  {skills.map((skillObj, index) => (
                    <div key={index} className="flex flex-col gap-2 mb-4 p-4 border border-white/10 rounded relative">
                      <Trash2 className="absolute top-4 right-4 w-5 h-5 text-gray-500 cursor-pointer hover:text-red-400" onClick={() => { const ns = [...skills]; ns.splice(index, 1); setSkills(ns); }} />
                      <input className="input-field flex-1 font-bold font-[family-name:var(--font-orbitron)] text-[#00f5ff]" value={skillObj.category} onChange={e => { const ns = [...skills]; ns[index].category = e.target.value; setSkills(ns); }} placeholder="Skill Category (e.g. Programming)" />
                      <input className="input-field mt-2" value={skillObj.items.join(', ')} onChange={e => { const ns = [...skills]; ns[index].items = e.target.value.split(',').map(s=>s.trim()); setSkills(ns); }} placeholder="Items (comma separated e.g. C++, Python)" />
                    </div>
                  ))}
                  <button className="btn-base mt-2 bg-white/5 w-full border border-white/10" onClick={() => setSkills([...skills, { category: "New Category", items: [] }])}>+ Add Category</button>
                </Field>
                <SaveBar onSave={() => saveData('portfolio_skills', skills)} />
              </Section>
            )}

            {activeTab === "profile" && (
              <Section title="Profile Section">
                <Field label="Name">
                  <input className="input-field" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                </Field>
                <Field label="Title / Role">
                  <input className="input-field" value={profile.role} onChange={e => setProfile({...profile, role: e.target.value})} />
                </Field>
                <Field label="Profile Image">
                  <input type="file" accept="image/*" className="input-field text-sm" onChange={async e => {
                    const f = e.target.files?.[0];
                    if (f) { const b64 = await toBase64(f); setProfile({...profile, profileBase64: b64}); }
                  }} />
                  {profile.profileBase64 && <img src={profile.profileBase64} alt="Preview" className="mt-4 w-24 h-24 object-cover rounded-full border border-[#00f5ff]/50" />}
                </Field>
                <SaveBar onSave={() => saveData('portfolio_profile', profile)} />
              </Section>
            )}

            {activeTab === "experience" && (
              <Section title="Experience Section">
                {experience.map((exp, index) => (
                  <div key={index} className="p-6 border border-white/10 rounded mb-4 bg-white/5 space-y-4 relative group">
                    <Trash2 className="absolute top-4 right-4 w-5 h-5 text-gray-500 cursor-pointer group-hover:text-red-500" onClick={() => { const nx = [...experience]; nx.splice(index, 1); setExperience(nx); }} />
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <input className="input-field" value={exp.company || ''} onChange={e => { const nx = [...experience]; nx[index].company = e.target.value; setExperience(nx); }} placeholder="Company" />
                      <input className="input-field" value={exp.role || ''} onChange={e => { const nx = [...experience]; nx[index].role = e.target.value; setExperience(nx); }} placeholder="Role" />
                      <input className="input-field" value={exp.location || ''} onChange={e => { const nx = [...experience]; nx[index].location = e.target.value; setExperience(nx); }} placeholder="Location (e.g. On-site)" />
                      <input className="input-field" value={exp.duration || ''} onChange={e => { const nx = [...experience]; nx[index].duration = e.target.value; setExperience(nx); }} placeholder="Duration (e.g. 2024 - Present)" />
                      <input className="input-field col-span-2" value={exp.skills ? exp.skills.join(", ") : ""} onChange={e => { const nx = [...experience]; nx[index].skills = e.target.value.split(",").map(s => s.trim()); setExperience(nx); }} placeholder="Skills (comma separated)" />
                    </div>
                    <textarea className="input-field h-24" value={exp.description || ''} onChange={e => { const nx = [...experience]; nx[index].description = e.target.value; setExperience(nx); }} placeholder="Description..." />
                  </div>
                ))}
                <button className="btn-base bg-white/5 border border-white/10 hover:bg-white/10 w-full" onClick={() => setExperience([...experience, {} as any])}>+ Add Entry</button>
                <SaveBar onSave={() => saveData('portfolio_experience', experience)} />
              </Section>
            )}

            {activeTab === "projects" && (
              <Section title="Projects Section">
                {projects.map((proj, index) => (
                  <div key={index} className="p-6 border border-cyan-800/20 rounded mb-4 bg-cyan-950/10 space-y-4 relative group">
                    <Trash2 className="absolute top-4 right-4 w-5 h-5 text-gray-500 cursor-pointer group-hover:text-red-500" onClick={() => { const np = [...projects]; np.splice(index, 1); setProjects(np); }} />
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <input className="input-field" value={proj.title || ''} onChange={e => { const np = [...projects]; np[index].title = e.target.value; setProjects(np); }} placeholder="Project Title" />
                      <input className="input-field" value={proj.category || ''} onChange={e => { const np = [...projects]; np[index].category = e.target.value; setProjects(np); }} placeholder="Category" />
                      <input className="input-field col-span-2" value={proj.tags ? proj.tags.join(", ") : ""} onChange={e => { const np = [...projects]; np[index].tags = e.target.value.split(",").map(t => t.trim()); setProjects(np); }} placeholder="Tags (comma separated)" />
                      <input className="input-field" value={proj.liveUrl || ''} onChange={e => { const np = [...projects]; np[index].liveUrl = e.target.value; setProjects(np); }} placeholder="Live URL" />
                      <input className="input-field" value={proj.github || ''} onChange={e => { const np = [...projects]; np[index].github = e.target.value; setProjects(np); }} placeholder="GitHub URL" />
                    </div>
                    <textarea className="input-field h-24" value={proj.description || ''} onChange={e => { const np = [...projects]; np[index].description = e.target.value; setProjects(np); }} placeholder="Description..." />
                  </div>
                ))}
                <button className="btn-base bg-white/5 border border-white/10 hover:bg-white/10 w-full" onClick={() => setProjects([...projects, {} as any])}>+ Add Entry</button>
                <SaveBar onSave={() => saveData('portfolio_projects', projects)} />
              </Section>
            )}

            {activeTab === "education" && (
              <Section title="Education Section">
                {education.map((edu, index) => (
                  <div key={index} className="p-6 border border-white/10 rounded mb-4 bg-white/5 space-y-4 relative group">
                    <Trash2 className="absolute top-4 right-4 w-5 h-5 text-gray-500 cursor-pointer group-hover:text-red-500" onClick={() => { const ne = [...education]; ne.splice(index, 1); setEducation(ne); }} />
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <input className="input-field col-span-2" value={edu.institution || ''} onChange={e => { const ne = [...education]; ne[index].institution = e.target.value; setEducation(ne); }} placeholder="Institution Name" />
                      <input className="input-field" value={edu.degree || ''} onChange={e => { const ne = [...education]; ne[index].degree = e.target.value; setEducation(ne); }} placeholder="Degree (e.g. B.E)" />
                      <input className="input-field" value={edu.field || ''} onChange={e => { const ne = [...education]; ne[index].field = e.target.value; setEducation(ne); }} placeholder="Field / Board" />
                      <input className="input-field" value={edu.years || ''} onChange={e => { const ne = [...education]; ne[index].years = e.target.value; setEducation(ne); }} placeholder="Years (e.g. 2020 - 2024)" />
                    </div>
                  </div>
                ))}
                <button className="btn-base bg-white/5 border border-white/10 hover:bg-white/10 w-full" onClick={() => setEducation([...education, {} as any])}>+ Add Entry</button>
                <SaveBar onSave={() => saveData('portfolio_education', education)} />
              </Section>
            )}

            {activeTab === "certifications" && (
              <Section title="Certifications Section">
                {certifications.map((cert, index) => (
                  <div key={index} className="p-6 border border-violet-800/20 rounded mb-4 bg-violet-950/10 space-y-4 relative group">
                    <Trash2 className="absolute top-4 right-4 w-5 h-5 text-gray-500 cursor-pointer group-hover:text-red-500" onClick={() => { const nc = [...certifications]; nc.splice(index, 1); setCertifications(nc); }} />
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <input className="input-field" value={cert.name || ''} onChange={e => { const nc = [...certifications]; nc[index].name = e.target.value; setCertifications(nc); }} placeholder="Certification Name" />
                      
                      <select className="input-field" value={cert.type || 'Functional'} onChange={e => { const nc = [...certifications]; nc[index].type = e.target.value; setCertifications(nc); }}>
                        <option value="Functional">Functional / Technical</option>
                        <option value="Non-Functional">Non-Functional</option>
                      </select>
                      
                      <div className="col-span-2">
                        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-[family-name:var(--font-jetbrains)]">PDF Upload / Link</label>
                        <input type="file" accept="application/pdf" className="input-field text-sm" onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const b64 = await toBase64(file);
                            const nc = [...certifications]; 
                            nc[index].pdfBase64 = b64; 
                            setCertifications(nc);
                          }
                        }} />
                      </div>
                    </div>
                  </div>
                ))}
                <button className="btn-base bg-white/5 border border-white/10 hover:bg-white/10 w-full" onClick={() => setCertifications([...certifications, {} as any])}>+ Add Entry</button>
                <SaveBar onSave={() => saveData('portfolio_certifications', certifications)} />
              </Section>
            )}

            {activeTab === "contact" && (
              <Section title="Contact Info Section">
                <div className="grid grid-cols-2 gap-4">
                  <Field label="Email Address"><input type="email" className="input-field" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} /></Field>
                  <Field label="WhatsApp Number"><input type="tel" className="input-field" value={contact.whatsapp} onChange={e => setContact({...contact, whatsapp: e.target.value})} /></Field>
                  <Field label="LinkedIn URL"><input type="url" className="input-field col-span-2" value={contact.linkedin} onChange={e => setContact({...contact, linkedin: e.target.value})} /></Field>
                  <Field label="Location"><input className="input-field col-span-2" value={contact.location} onChange={e => setContact({...contact, location: e.target.value})} /></Field>
                </div>
                <SaveBar onSave={() => saveData('portfolio_contact', contact)} />
              </Section>
            )}

          </motion.div>
        </div>

        {/* Global Publish Header Action */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/90 to-transparent border-t border-cyan-500/20 flex justify-center items-center">
             <button 
                onClick={handlePublish}
                className="group relative px-12 py-4 bg-cyan-900/30 font-[family-name:var(--font-jetbrains)] font-bold text-[#00f5ff] hover:bg-[#00f5ff]/20 border border-[#00f5ff] transition-all uppercase tracking-[0.2em] flex items-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(0,245,255,0.2)]"
              >
                <div className="absolute inset-0 w-full h-full bg-[#00f5ff]/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <Rocket className="w-5 h-5 relative z-10" />
                <span className="relative z-10">🚀 Publish Portfolio Updates</span>
              </button>
        </div>
      </div>
    </div>
  );
}

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="space-y-6">
    <h2 className="text-3xl font-[family-name:var(--font-orbitron)] font-bold text-white mb-8 border-b border-white/10 pb-4">{title}</h2>
    {children}
  </div>
);

const Field = ({ label, children }: { label: string, children: React.ReactNode }) => (
  <div className="flex flex-col gap-2 relative">
    <label className="text-xs uppercase tracking-wider text-gray-400 font-[family-name:var(--font-jetbrains)]">{label}</label>
    {children}
  </div>
);

const SaveBar = ({ onSave }: { onSave: () => void }) => (
  <div className="pt-6 mt-6 border-t border-white/10 flex justify-end">
    <button onClick={onSave} className="px-6 py-2 bg-white text-black font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2 rounded text-sm">
      <Save className="w-4 h-4" /> Save Section
    </button>
  </div>
);

const LockKey = (props: React.ComponentProps<"svg">) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
  </svg>
);
