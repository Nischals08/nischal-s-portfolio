"use client";
import { useState } from "react";
import { useCrud } from "../../../hooks/useCrud";
import FileUploader from "../components/FileUploader";

export default function ProjectsPage() {
  const { data, loading, deleteItem, createItem, updateItem } = useCrud("projects");
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: "", description: "", techStack: "", githubLink: "", liveLink: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", formData.title);
    fd.append("description", formData.description);
    fd.append("githubLink", formData.githubLink);
    fd.append("liveLink", formData.liveLink);
    // Convert tech stack comma string to array or just leave server to handle it, 
    // Wait, Express handles form fields as strings. So we can send it as string and parse it, but I'll send it as string array item.
    formData.techStack.split(',').forEach(t => fd.append("techStack[]", t.trim()));

    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("file", fileInput.files[0]);
      fd.append("isThumbnail", "true");
    }

    if (editingId) await updateItem(editingId, fd);
    else await createItem(fd);

    setEditingId(null);
    setFormData({ title: "", description: "", techStack: "", githubLink: "", liveLink: "" });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-syne text-electricCyan mb-6">Projects Management</h2>
      <form onSubmit={handleSubmit} className="bg-black/30 p-6 rounded border border-gray-800 space-y-4 mb-8">
        <input className="w-full bg-black border border-gray-700 p-2 text-white" placeholder="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
        <textarea className="w-full bg-black border border-gray-700 p-2 text-white" placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required />
        <input className="w-full bg-black border border-gray-700 p-2 text-white" placeholder="Tech Stack (comma separated)" value={formData.techStack} onChange={e => setFormData({...formData, techStack: e.target.value})} />
        <div className="grid grid-cols-2 gap-4">
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="GitHub Link" value={formData.githubLink} onChange={e => setFormData({...formData, githubLink: e.target.value})} />
          <input className="bg-black border border-gray-700 p-2 text-white" placeholder="Live Demo Link" value={formData.liveLink} onChange={e => setFormData({...formData, liveLink: e.target.value})} />
        </div>
        <FileUploader label="Upload Project Thumbnail" onUploadSuccess={()=>{}} />
        <button type="submit" className="border border-neonViolet px-4 py-2 hover:bg-neonViolet/20">SAVE</button>
      </form>

      <div className="grid grid-cols-2 gap-4">
        {data.map(item => (
          <div key={item._id} className="border border-gray-800 p-4 bg-black/50">
             <h4 className="font-bold text-electricCyan text-lg">{item.title}</h4>
             <p className="text-xs text-gray-400 mt-2 truncate">{item.description}</p>
             <div className="space-x-4 mt-4 text-right">
                <button onClick={() => deleteItem(item._id)} className="text-red-500 text-sm">Delete</button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
