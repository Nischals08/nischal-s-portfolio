"use client";
import { useState, useRef } from "react";

type FileUploaderProps = {
  onUploadSuccess: (fileUrl: string, fileType: string) => void;
  label: string;
};

export default function FileUploader({ onUploadSuccess, label }: FileUploaderProps) {
  const [selectedType, setSelectedType] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTypeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedType(e.target.value);
    setFile(null);
    setPreview(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      if (selectedFile.type.startsWith("image/")) {
        setPreview(URL.createObjectURL(selectedFile));
      } else {
        setPreview("Document Selected: " + selectedFile.name);
      }
    }
  };

  const getAcceptAttribute = () => {
    switch(selectedType) {
      case "image": return "image/jpeg, image/jpg";
      case "png": return "image/png";
      case "svg": return "image/svg+xml";
      case "pdf": return "application/pdf";
      case "doc": return "application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document";
      default: return "";
    }
  };

  return (
    <div className="border border-white/10 p-4 rounded-lg bg-black/30">
      <label className="block text-sm font-jetbrains text-electricCyan mb-2">{label}</label>
      
      <div className="space-y-4">
        <select 
          value={selectedType}
          onChange={handleTypeSelect}
          className="w-full bg-black/50 border border-gray-700 text-white p-2 text-sm focus:outline-none focus:border-neonViolet"
        >
          <option value="" disabled>1. Select File Type</option>
          <option value="image">Image (JPG/JPEG)</option>
          <option value="png">Image (PNG)</option>
          <option value="svg">Vector (SVG)</option>
          <option value="pdf">Document (PDF)</option>
          <option value="doc">Word Document</option>
        </select>

        {selectedType && (
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept={getAcceptAttribute()}
            className="block text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-neonViolet/20 file:text-electricCyan hover:file:bg-neonViolet/30"
          />
        )}

        {preview && (
          <div className="mt-4">
            {file?.type.startsWith("image/") ? (
               <img src={preview} alt="Preview" className="max-h-32 rounded border border-gray-700" />
            ) : (
               <p className="text-sm font-jetbrains text-gray-300">{preview}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
