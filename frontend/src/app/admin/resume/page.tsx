"use client";
import { useState } from "react";
import { useCrud } from "../../../hooks/useCrud";
import FileUploader from "../components/FileUploader";

export default function ResumePage() {
  const { data, loading, createItem, updateItem } = useCrud("resume");
  const [formData, setFormData] = useState({ isVisible: "true" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("isVisible", formData.isVisible);
    
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput && fileInput.files && fileInput.files[0]) {
      fd.append("file", fileInput.files[0]);
    }

    if (data && data.length > 0) {
        await updateItem(data[0]._id, fd);
    } else {
        await createItem(fd);
    }
  };

  if (loading) return <div>Loading...</div>;

  const currentResume = data.length > 0 ? data[0] : null;

  return (
    <div>
      <h2 className="text-2xl font-syne text-electricCyan mb-6">Resume Settings</h2>
      
      {currentResume && (
         <div className="bg-black/50 p-4 border border-neonViolet rounded mb-8 flex justify-between items-center">
            <div>
               <p className="font-jetbrains text-sm">Downloads: <span className="text-electricCyan font-bold">{currentResume.downloadCount}</span></p>
               <p className="font-jetbrains text-sm">Status: {currentResume.isVisible ? "Visible" : "Hidden"}</p>
            </div>
            <a href={currentResume.fileUrl} target="_blank" className="text-neonViolet underline text-sm">View Current PDF</a>
         </div>
      )}

      <form onSubmit={handleSubmit} className="bg-black/30 p-6 rounded border border-gray-800 space-y-4">
        <label className="flex items-center space-x-2 text-sm text-gray-300">
           <input type="checkbox" checked={formData.isVisible === "true"} onChange={e => setFormData({isVisible: e.target.checked ? "true" : "false"})} />
           <span>Show Resume on Public Portfolio</span>
        </label>
        
        <FileUploader label="Upload New Resume PDF" onUploadSuccess={()=>{}} />
        <button type="submit" className="border border-neonViolet px-4 py-2 hover:bg-neonViolet/20">SAVE/UPLOAD</button>
      </form>
    </div>
  );
}
