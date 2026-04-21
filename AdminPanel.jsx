import React, { useState, useEffect } from "react";
import { Lock, Save, Trash2, Upload, Rocket, CheckCircle, User, Briefcase, GraduationCap, Award, Mail, Image as ImageIcon, LayoutDashboard } from "lucide-react";

// Types
type Toast = { id: number; message: string; type: "success" | "error" };

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [activeTab, setActiveTab] = useState("home");

  // Sections State
  const [home, setHome] = useState({ headline: "", subheading: "", bgBase64: "" });
  const [about, setAbout] = useState({ text: "", skills: [] as string[] });
  const [newSkill, setNewSkill] = useState("");
  const [profile, setProfile] = useState({ name: "", role: "", profileBase64: "" });
  const [experience, setExperience] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [education, setEducation] = useState<any[]>([]);
  const [certifications, setCertifications] = useState<any[]>([]);
  const [contact, setContact] = useState({ email: "", whatsapp: "", linkedin: "", location: "" });

  // Init Data from Global window.storage
  useEffect(() => {
    if (!isAuthenticated) return;
    try {
      const getStore = (key: string, _default: any) => {
        // Safe access for the specific window.storage prompt requirements
        const globalWindow = window as any;
        if (globalWindow.storage && globalWindow.storage.get) {
          const val = globalWindow.storage.get(key);
          return val ? JSON.parse(val) : _default;
        }
        // Fallback to standard localStorage if run outside the sandbox
        const fallback = localStorage.getItem(key);
        return fallback ? JSON.parse(fallback) : _default;
      };

      setHome(getStore("portfolio_home", { headline: "", subheading: "", bgBase64: "" }));
      setAbout(getStore("portfolio_about", { text: "", skills: [] }));
      setProfile(getStore("portfolio_profile", { name: "", role: "", profileBase64: "" }));
      setExperience(getStore("portfolio_experience", []));
      setProjects(getStore("portfolio_projects", []));
      setEducation(getStore("portfolio_education", []));
      setCertifications(getStore("portfolio_certifications", []));
      setContact(getStore("portfolio_contact", { email: "", whatsapp: "", linkedin: "", location: "" }));
    } catch (e) {
      console.error("Storage parsing failed", e);
    }
  }, [isAuthenticated]);

  // Utilities
  const showToast = (message: string, type: "success" | "error" = "success") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((toast) => toast.id !== id)), 3000);
  };

  const saveData = (key: string, data: any) => {
    const globalWindow = window as any;
    const strData = JSON.stringify(data);
    
    // Immediate sync per requirements using window.storage.set
    if (globalWindow.storage && globalWindow.storage.set) {
      globalWindow.storage.set(key, strData);
    } else {
      localStorage.setItem(key, strData); // standard web fallback
    }
    
    showToast(`✅ Saved! (${key.split('_')[1].toUpperCase()})`);
  };

  const toBase64 = (file: File): Promise<string> => new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, setter: Function, dataObj: any, fieldKey: string, filenameKey?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await toBase64(file);
      if (filenameKey) {
        setter({ ...dataObj, [fieldKey]: base64, [filenameKey]: file.name });
      } else {
        setter({ ...dataObj, [fieldKey]: base64 });
      }
    }
  };

  const handlePublish = () => {
    const globalWindow = window as any;
    if (typeof globalWindow.sendPrompt === "function") {
      globalWindow.sendPrompt("refresh portfolio");
    } else {
      console.log(`sendPrompt("refresh portfolio") triggered (sandbox function not found)`);
      window.dispatchEvent(new Event("refresh portfolio")); // Dispatch custom event dynamically
    }
    showToast("🚀 Portfolio Update sequence triggered!", "success");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-6 text-white tracking-wide">
        <div className="w-full max-w-sm bg-neutral-800 p-8 rounded border border-neutral-700 text-center shadow-2xl">
          <Lock className="w-10 h-10 mx-auto text-blue-400 mb-6" />
          <h2 className="text-xl font-bold text-white mb-6 uppercase">Admin Login</h2>
          <input 
            type="password" 
            placeholder="Enter Password"
            className="w-full bg-neutral-900 border border-neutral-700 text-white outline-none p-4 rounded mb-6 text-center"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && setIsAuthenticated(true)}
          />
          <button onClick={() => setIsAuthenticated(true)} className="w-full py-4 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition-all">Secure Login</button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "home", icon: LayoutDashboard, label: "Home" },
    { id: "about", icon: User, label: "About" },
    { id: "profile", icon: ImageIcon, label: "Profile" },
    { id: "experience", icon: Briefcase, label: "Experience" },
    { id: "projects", icon: Rocket, label: "Projects" },
    { id: "education", icon: GraduationCap, label: "Education" },
    { id: "certifications", icon: Award, label: "Certifications" },
    { id: "contact", icon: Mail, label: "Contact Me" },
  ];

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-800 flex overflow-hidden">
      
      {/* Toast Overlay */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className={`px-4 py-3 rounded shadow-lg border font-semibold flex items-center gap-2 ${t.type === 'success' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'}`}>
            <CheckCircle className="w-5 h-5" /> {t.message}
          </div>
        ))}
      </div>

      {/* Sidebar Navigation */}
      <div className="w-64 border-r border-neutral-200 bg-white flex flex-col h-screen overflow-y-auto">
        <div className="p-6 border-b border-neutral-100">
          <h1 className="text-xl font-bold text-neutral-900">Portfolio CMS</h1>
          <p className="text-xs text-neutral-500 mt-1">v2.0 // Local Storage</p>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1">
          {tabs.map((t) => (
            <button 
              key={t.id} 
              onClick={() => setActiveTab(t.id)} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left text-sm font-medium ${activeTab === t.id ? "bg-blue-50 text-blue-700" : "hover:bg-neutral-50 text-neutral-600"}`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen relative bg-neutral-50">
        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="max-w-4xl mx-auto pb-32">
            
            {/* 1. Home Section */}
            {activeTab === "home" && (
              <Section title="Home Section">
                <Field label="Headline">
                  <input className="w-full p-3 border border-neutral-300 rounded bg-white mt-1" value={home.headline} onChange={e => setHome({...home, headline: e.target.value})} placeholder="Hi, I am..." />
                </Field>
                <Field label="Subheading / Tagline">
                  <input className="w-full p-3 border border-neutral-300 rounded bg-white mt-1" value={home.subheading} onChange={e => setHome({...home, subheading: e.target.value})} placeholder="Full Stack Developer" />
                </Field>
                <Field label="Background Image">
                  <input type="file" accept="image/*" className="mt-1" onChange={e => handleFileUpload(e, setHome, home, 'bgBase64')} />
                  {home.bgBase64 && <img src={home.bgBase64} alt="Preview" className="mt-4 max-w-[250px] rounded shadow" />}
                </Field>
                <SaveBar onSave={() => saveData('portfolio_home', home)} />
              </Section>
            )}

            {/* 2. About Section */}
            {activeTab === "about" && (
              <Section title="About Section">
                <Field label="About Me Text">
                  <textarea className="w-full p-3 border border-neutral-300 rounded bg-white mt-1 min-h-[150px]" value={about.text} onChange={e => setAbout({...about, text: e.target.value})} />
                </Field>
                <Field label="Skills List">
                  <div className="flex gap-2">
                    <input className="w-full p-3 border border-neutral-300 rounded bg-white" value={newSkill} onChange={e => setNewSkill(e.target.value)} placeholder="E.g. React, Node.js" onKeyDown={e => { if(e.key==='Enter' && newSkill) { setAbout({...about, skills: [...about.skills, newSkill]}); setNewSkill(""); } }} />
                    <button className="px-6 bg-neutral-800 text-white rounded" onClick={() => { if(newSkill) { setAbout({...about, skills: [...about.skills, newSkill]}); setNewSkill(""); } }}>Add</button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {about.skills.map((s, i) => (
                      <span key={i} className="px-3 py-1.5 bg-neutral-200 rounded-full text-neutral-800 text-sm flex items-center gap-2">
                        {s} <Trash2 className="w-3 h-3 cursor-pointer text-neutral-500 hover:text-red-500" onClick={() => setAbout({...about, skills: about.skills.filter((_, idx) => idx !== i)})} />
                      </span>
                    ))}
                  </div>
                </Field>
                <SaveBar onSave={() => saveData('portfolio_about', about)} />
              </Section>
            )}

            {/* 3. Profile Section */}
            {activeTab === "profile" && (
              <Section title="Profile Section">
                <Field label="Name">
                  <input className="w-full p-3 border border-neutral-300 rounded bg-white mt-1" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} />
                </Field>
                <Field label="Title / Role">
                  <input className="w-full p-3 border border-neutral-300 rounded bg-white mt-1" value={profile.role} onChange={e => setProfile({...profile, role: e.target.value})} />
                </Field>
                <Field label="Profile Image">
                  <input type="file" accept="image/*" className="mt-1" onChange={e => handleFileUpload(e, setProfile, profile, 'profileBase64')} />
                  {profile.profileBase64 && <img src={profile.profileBase64} alt="Preview" className="mt-4 w-32 h-32 object-cover rounded-full shadow" />}
                </Field>
                <SaveBar onSave={() => saveData('portfolio_profile', profile)} />
              </Section>
            )}

            {/* 4. Experience Section */}
            {activeTab === "experience" && (
              <Section title="Experience Section">
                {experience.map((exp, index) => (
                  <div key={index} className="p-6 border border-neutral-300 rounded bg-white mb-4 relative shadow-sm">
                    <Trash2 className="absolute top-6 right-6 w-5 h-5 text-neutral-400 cursor-pointer hover:text-red-500" onClick={() => { const nx = [...experience]; nx.splice(index, 1); setExperience(nx); showToast("🗑️ Deleted!", "error"); }} />
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <input className="p-3 border rounded" value={exp.company || ''} onChange={e => { const nx = [...experience]; nx[index].company = e.target.value; setExperience(nx); }} placeholder="Company Name" />
                      <input className="p-3 border rounded" value={exp.role || ''} onChange={e => { const nx = [...experience]; nx[index].role = e.target.value; setExperience(nx); }} placeholder="Role / Position" />
                      <input className="p-3 border rounded" type="date" value={exp.startDate || ''} onChange={e => { const nx = [...experience]; nx[index].startDate = e.target.value; setExperience(nx); }} />
                      <input className="p-3 border rounded" type="date" value={exp.endDate || ''} onChange={e => { const nx = [...experience]; nx[index].endDate = e.target.value; setExperience(nx); }} />
                      <textarea className="p-3 border rounded col-span-2 min-h-[100px]" value={exp.description || ''} onChange={e => { const nx = [...experience]; nx[index].description = e.target.value; setExperience(nx); }} placeholder="Description..." />
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-neutral-300 rounded text-neutral-500 font-semibold hover:border-neutral-400 hover:bg-neutral-100 transition-all font-mono" onClick={() => setExperience([...experience, {}])}>+ ADD EXPERIENCE</button>
                <SaveBar onSave={() => saveData('portfolio_experience', experience)} />
              </Section>
            )}

            {/* 5. Projects Section */}
            {activeTab === "projects" && (
              <Section title="Projects Section">
                {projects.map((proj, index) => (
                  <div key={index} className="p-6 border border-neutral-300 rounded bg-white mb-4 relative shadow-sm">
                    <Trash2 className="absolute top-6 right-6 w-5 h-5 text-neutral-400 cursor-pointer hover:text-red-500" onClick={() => { const np = [...projects]; np.splice(index, 1); setProjects(np); showToast("🗑️ Deleted!", "error"); }} />
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <input className="p-3 border rounded col-span-2" value={proj.title || ''} onChange={e => { const np = [...projects]; np[index].title = e.target.value; setProjects(np); }} placeholder="Project Title" />
                      <input className="p-3 border rounded" value={proj.liveUrl || ''} onChange={e => { const np = [...projects]; np[index].liveUrl = e.target.value; setProjects(np); }} placeholder="Live URL" />
                      <input className="p-3 border rounded" value={proj.github || ''} onChange={e => { const np = [...projects]; np[index].github = e.target.value; setProjects(np); }} placeholder="GitHub URL" />
                      <input className="p-3 border rounded col-span-2" value={proj.techStack || ''} onChange={e => { const np = [...projects]; np[index].techStack = e.target.value; setProjects(np); }} placeholder="Tech Stack (comma separated)" />
                      <textarea className="p-3 border rounded col-span-2 min-h-[100px]" value={proj.description || ''} onChange={e => { const np = [...projects]; np[index].description = e.target.value; setProjects(np); }} placeholder="Description..." />
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-neutral-300 rounded text-neutral-500 font-semibold hover:border-neutral-400 hover:bg-neutral-100 transition-all font-mono" onClick={() => setProjects([...projects, {}])}>+ ADD PROJECT</button>
                <SaveBar onSave={() => saveData('portfolio_projects', projects)} />
              </Section>
            )}

            {/* 6. Education Section */}
            {activeTab === "education" && (
              <Section title="Education Section">
                {education.map((edu, index) => (
                  <div key={index} className="p-6 border border-neutral-300 rounded bg-white mb-4 relative shadow-sm">
                    <Trash2 className="absolute top-6 right-6 w-5 h-5 text-neutral-400 cursor-pointer hover:text-red-500" onClick={() => { const ne = [...education]; ne.splice(index, 1); setEducation(ne); showToast("🗑️ Deleted!", "error"); }} />
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <input className="p-3 border rounded" value={edu.institution || ''} onChange={e => { const ne = [...education]; ne[index].institution = e.target.value; setEducation(ne); }} placeholder="Institution Name" />
                      <input className="p-3 border rounded" value={edu.degree || ''} onChange={e => { const ne = [...education]; ne[index].degree = e.target.value; setEducation(ne); }} placeholder="Degree" />
                      <input className="p-3 border rounded col-span-2" value={edu.field || ''} onChange={e => { const ne = [...education]; ne[index].field = e.target.value; setEducation(ne); }} placeholder="Field of Study" />
                      <input className="p-3 border rounded" value={edu.years || ''} onChange={e => { const ne = [...education]; ne[index].years = e.target.value; setEducation(ne); }} placeholder="Year From - To" />
                      <input className="p-3 border rounded" value={edu.grade || ''} onChange={e => { const ne = [...education]; ne[index].grade = e.target.value; setEducation(ne); }} placeholder="Grade/CGPA" />
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-neutral-300 rounded text-neutral-500 font-semibold hover:border-neutral-400 hover:bg-neutral-100 transition-all font-mono" onClick={() => setEducation([...education, {}])}>+ ADD EDUCATION</button>
                <SaveBar onSave={() => saveData('portfolio_education', education)} />
              </Section>
            )}

            {/* 7. Certifications Section */}
            {activeTab === "certifications" && (
              <Section title="Certifications Section">
                {certifications.map((cert, index) => (
                  <div key={index} className="p-6 border border-neutral-300 rounded bg-white mb-4 relative shadow-sm">
                    <Trash2 className="absolute top-6 right-6 w-5 h-5 text-neutral-400 cursor-pointer hover:text-red-500" onClick={() => { const nc = [...certifications]; nc.splice(index, 1); setCertifications(nc); showToast("🗑️ Deleted!", "error"); }} />
                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <input className="p-3 border rounded" value={cert.name || ''} onChange={e => { const nc = [...certifications]; nc[index].name = e.target.value; setCertifications(nc); }} placeholder="Certification Name" />
                      <input className="p-3 border rounded" value={cert.organization || ''} onChange={e => { const nc = [...certifications]; nc[index].organization = e.target.value; setCertifications(nc); }} placeholder="Issuing Organization" />
                      <input className="p-3 border rounded" type="date" value={cert.date || ''} onChange={e => { const nc = [...certifications]; nc[index].date = e.target.value; setCertifications(nc); }} />
                      
                      <select className="p-3 border rounded" value={cert.type || ''} onChange={e => { const nc = [...certifications]; nc[index].type = e.target.value; setCertifications(nc); }}>
                        <option value="">Select Type</option>
                        <option value="Functional">Functional</option>
                        <option value="Non-Functional">Non-Functional</option>
                      </select>
                      
                      <div className="col-span-2 p-4 bg-neutral-50 border border-neutral-200 mt-2">
                        <label className="block text-sm font-semibold mb-2">Upload Certification PDF</label>
                        <input type="file" accept="application/pdf" onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const b64 = await toBase64(file);
                            const nc = [...certifications]; 
                            nc[index].filename = file.name;
                            nc[index].pdfBase64 = b64; 
                            setCertifications(nc);
                          }
                        }} />
                        {cert.filename && <div className="mt-3 text-sm text-blue-600 font-medium">📄 Attached: {cert.filename}</div>}
                      </div>
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-neutral-300 rounded text-neutral-500 font-semibold hover:border-neutral-400 hover:bg-neutral-100 transition-all font-mono" onClick={() => setCertifications([...certifications, {}])}>+ ADD CERTIFICATION</button>
                <SaveBar onSave={() => saveData('portfolio_certifications', certifications)} />
              </Section>
            )}

            {/* 8. Contact Me Section */}
            {activeTab === "contact" && (
              <Section title="Contact Me Section">
                <div className="grid grid-cols-2 gap-6">
                  <Field label="Email Address">
                    <input type="email" className="w-full p-3 border border-neutral-300 rounded bg-white mt-1" value={contact.email} onChange={e => setContact({...contact, email: e.target.value})} />
                  </Field>
                  <Field label="WhatsApp Number">
                    <input type="tel" className="w-full p-3 border border-neutral-300 rounded bg-white mt-1" value={contact.whatsapp} onChange={e => setContact({...contact, whatsapp: e.target.value})} placeholder="+1 234 567 8900" />
                  </Field>
                  <Field label="LinkedIn URL">
                    <input type="url" className="w-full p-3 border border-neutral-300 rounded bg-white mt-1 col-span-2" value={contact.linkedin} onChange={e => setContact({...contact, linkedin: e.target.value})} />
                  </Field>
                  <Field label="Location">
                    <input className="w-full p-3 border border-neutral-300 rounded bg-white mt-1 col-span-2" value={contact.location} onChange={e => setContact({...contact, location: e.target.value})} />
                  </Field>
                </div>
                <SaveBar onSave={() => saveData('portfolio_contact', contact)} />
              </Section>
            )}

          </div>
        </div>

        {/* Global Publish Header Action */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-neutral-200 shadow-[0_-10px_20px_rgba(0,0,0,0.02)] flex justify-center items-center">
             <button 
                onClick={handlePublish}
                className="px-10 py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all uppercase tracking-wide shadow-lg flex items-center gap-3"
              >
                <Rocket className="w-5 h-5" /> 
                🚀 Publish Portfolio Updates
              </button>
        </div>
      </div>

    </div>
  );
}

// Helpers
const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-neutral-800 mb-6 border-b border-neutral-200 pb-4">{title}</h2>
    {children}
  </div>
);

const Field = ({ label, children }: { label: string, children: React.ReactNode }) => (
  <div className="flex flex-col">
    <label className="text-sm font-semibold text-neutral-600">{label}</label>
    {children}
  </div>
);

const SaveBar = ({ onSave }: { onSave: () => void }) => (
  <div className="pt-6 mt-6 border-t border-dashed border-neutral-300 flex justify-end">
    <button onClick={onSave} className="px-6 py-2.5 bg-neutral-900 text-white font-semibold rounded hover:bg-neutral-800 transition-colors flex items-center gap-2 text-sm shadow">
      <Save className="w-4 h-4" /> Save Section
    </button>
  </div>
);
