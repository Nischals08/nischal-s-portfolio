"use client";
import { useState, useEffect } from "react";
import { useCrud } from "../../../hooks/useCrud";
import FileUploader from "../components/FileUploader";

export default function AboutPage() {
  const { data, loading, createItem, updateItem } = useCrud("about");
  
  const [formData, setFormData] = useState({
    name: "", bio: ""
  });

  useEffect(() => {
     if (data && data.length > 0) {
         setFormData({ name: data[0].name, bio: data[0].bio });
     }
  }, [data]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("bio", formData.bio);
    
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("file", fileInput.files[0]);
      fd.append("isProfile", "true");
    }

    if (data.length > 0) {
        await updateItem(data[0]._id, fd);
    } else {
        await createItem(fd);
    }
    alert("Saved");
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-syne text-electricCyan mb-6">About Section</h2>
      <form onSubmit={handleSubmit} className="bg-black/30 p-6 rounded border border-gray-800 space-y-4">
        <input className="w-full bg-black border border-gray-700 p-2 text-white" placeholder="Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
        <textarea className="w-full h-32 bg-black border border-gray-700 p-2 text-white mt-4" placeholder="Bio" value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} required />
        
        {data.length > 0 && data[0].profilePictureUrl && (
            <img src={data[0].profilePictureUrl} className="w-24 h-24 object-cover rounded-full border border-neonViolet" />
        )}
        
        <FileUploader label="Upload Profile Picture" onUploadSuccess={()=>{}} />
        <button type="submit" className="border border-neonViolet px-4 py-2 hover:bg-neonViolet/20 block">SAVE</button>
      </form>
    </div>
  );
}
