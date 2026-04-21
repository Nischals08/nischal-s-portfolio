"use client";
import { useState } from "react";
import { useCrud } from "../../../hooks/useCrud";
import FileUploader from "../components/FileUploader";

export default function ExperiencePage() {
  const { data, loading, deleteItem, createItem, updateItem } = useCrud("experience");
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    company: "", role: "", startDate: "", endDate: "", description: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
    
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("file", fileInput.files[0]);
      fd.append("isLogo", "true");
    }

    if (editingId) await updateItem(editingId, fd);
    else await createItem(fd);

    setEditingId(null);
    setFormData({ company: "", role: "", startDate: "", endDate: "", description: "" });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-syne text-electricCyan mb-6">Experience Management</h2>
      
      <form onSubmit={handleSubmit} className="bg-black/30 p-6 rounded border border-gray-800 space-y-4 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Company" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Role" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Start Date" value={formData.startDate} onChange={e => setFormData({...formData, startDate: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="End Date" value={formData.endDate} onChange={e => setFormData({...formData, endDate: e.target.value})} />
        </div>
        <textarea className="w-full bg-black border border-gray-700 p-2 text-white mt-4" placeholder="Description/Responsibilities" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        <FileUploader label="Upload Company Logo" onUploadSuccess={()=>{}} />
        <button type="submit" className="border border-neonViolet px-4 py-2 hover:bg-neonViolet/20">SAVE</button>
      </form>

      <div className="space-y-4">
        {data.map(item => (
          <div key={item._id} className="border border-gray-800 p-4 flex justify-between bg-black/50">
             <div>
               <h4 className="font-bold text-electricCyan">{item.role} @ {item.company}</h4>
               <p className="text-xs text-gray-400">{item.startDate} - {item.endDate || "Present"}</p>
             </div>
             <div className="space-x-4">
                <button onClick={() => { setEditingId(item._id); setFormData(item); }} className="text-neonViolet text-sm">Edit</button>
                <button onClick={() => deleteItem(item._id)} className="text-red-500 text-sm">Delete</button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
