"use client";
import { useState } from "react";
import { useCrud } from "../../../hooks/useCrud";
import FileUploader from "../components/FileUploader";

export default function EducationPage() {
  const { data, loading, deleteItem, createItem, updateItem } = useCrud("education");
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    institution: "", degree: "", fieldOfStudy: "", startYear: "", endYear: "", description: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
    // Retrieve the file input value locally if we were doing deep uploader integrations
    // For simplicity, assuming a global or ref approach for the uploader, or just submitting the form fields.
    // To support file uploads via FileUploader in this raw form without context:
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("file", fileInput.files[0]);
      fd.append("isLogo", "true");
    }

    if (editingId) await updateItem(editingId, fd);
    else await createItem(fd);

    setEditingId(null);
    setFormData({ institution: "", degree: "", fieldOfStudy: "", startYear: "", endYear: "", description: "" });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-syne text-electricCyan mb-6">Education Management</h2>
      
      <form onSubmit={handleSubmit} className="bg-black/30 p-6 rounded border border-gray-800 space-y-4 mb-8">
        <h3 className="text-neonViolet font-jetbrains">{editingId ? "Edit" : "Add"} Entry</h3>
        <div className="grid grid-cols-2 gap-4">
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Institution" value={formData.institution} onChange={e => setFormData({...formData, institution: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Degree" value={formData.degree} onChange={e => setFormData({...formData, degree: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Field of Study" value={formData.fieldOfStudy} onChange={e => setFormData({...formData, fieldOfStudy: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Start Year" value={formData.startYear} onChange={e => setFormData({...formData, startYear: e.target.value})} required />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="End Year" value={formData.endYear} onChange={e => setFormData({...formData, endYear: e.target.value})} />
        </div>
        <textarea className="w-full bg-black border border-gray-700 p-2 text-white mt-4" placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
        
        <FileUploader label="Upload Institution Logo" onUploadSuccess={()=>{}} />
        
        <button type="submit" className="border border-neonViolet px-4 py-2 hover:bg-neonViolet/20">SAVE</button>
        {editingId && <button type="button" onClick={() => setEditingId(null)} className="ml-4 text-gray-500 hover:text-white">Cancel</button>}
      </form>

      <div className="space-y-4">
        {data.map(item => (
          <div key={item._id} className="border border-gray-800 p-4 flex justify-between bg-black/50">
             <div>
               <h4 className="font-bold text-electricCyan">{item.degree} at {item.institution}</h4>
               <p className="text-xs text-gray-400">{item.startYear} - {item.endYear || "Present"}</p>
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
