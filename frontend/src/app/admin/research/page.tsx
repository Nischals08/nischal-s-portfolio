"use client";
import { useState } from "react";
import { useCrud } from "../../../hooks/useCrud";
import FileUploader from "../components/FileUploader";

export default function ResearchPage() {
  const { data, loading, deleteItem, createItem, updateItem } = useCrud("research");
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "", abstract: "", publicationDate: "", journalOrConference: "", publicationLink: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
    
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("file", fileInput.files[0]);
      fd.append("isPaper", "true");
    }

    if (editingId) await updateItem(editingId, fd);
    else await createItem(fd);

    setEditingId(null);
    setFormData({ title: "", abstract: "", publicationDate: "", journalOrConference: "", publicationLink: "" });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-syne text-electricCyan mb-6">Research & Papers</h2>
      
      <form onSubmit={handleSubmit} className="bg-black/30 p-6 rounded border border-gray-800 space-y-4 mb-8">
        <input className="w-full bg-black border border-gray-700 p-2 text-white" placeholder="Paper Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
        <div className="grid grid-cols-2 gap-4">
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Journal/Conference" value={formData.journalOrConference} onChange={e => setFormData({...formData, journalOrConference: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Publication Date" value={formData.publicationDate} onChange={e => setFormData({...formData, publicationDate: e.target.value})} />
        </div>
        <textarea className="w-full bg-black border border-gray-700 p-2 text-white mt-4" placeholder="Abstract" value={formData.abstract} onChange={e => setFormData({...formData, abstract: e.target.value})} required />
        <input className="w-full bg-black border border-gray-700 p-2 text-white" placeholder="External Publication Link" value={formData.publicationLink} onChange={e => setFormData({...formData, publicationLink: e.target.value})} />
        
        <FileUploader label="Upload Full Paper (PDF)" onUploadSuccess={()=>{}} />
        <button type="submit" className="border border-neonViolet px-4 py-2 hover:bg-neonViolet/20">SAVE</button>
      </form>

      <div className="space-y-4">
        {data.map(item => (
          <div key={item._id} className="border border-gray-800 p-4 flex justify-between bg-black/50">
             <div>
               <h4 className="font-bold text-electricCyan">{item.title}</h4>
               <p className="text-xs text-gray-400">{item.journalOrConference} | {item.publicationDate}</p>
             </div>
             <div className="space-x-4">
                <button onClick={() => deleteItem(item._id)} className="text-red-500 text-sm">Delete</button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
