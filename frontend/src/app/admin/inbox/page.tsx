"use client";
import { useState, useEffect } from "react";

export default function InboxPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [replyBody, setReplyBody] = useState("");
  const [sending, setSending] = useState(false);

  const fetchContacts = async () => {
    const token = localStorage.getItem("adminToken");
    const res = await fetch("http://localhost:5000/api/contacts", {
       headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setContacts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const openContact = async (contact: any) => {
    const token = localStorage.getItem("adminToken");
    const res = await fetch(`http://localhost:5000/api/contacts/${contact._id}`, {
       headers: { Authorization: `Bearer ${token}` }
    });
    const fullContact = await res.json();
    setSelectedContact(fullContact);
    fetchContacts(); // refresh unread status
  };

  const sendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const token = localStorage.getItem("adminToken");
    const res = await fetch(`http://localhost:5000/api/contacts/${selectedContact._id}/reply`, {
       method: "POST",
       headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
       body: JSON.stringify({ replyBody })
    });
    const updated = await res.json();
    setSelectedContact(updated);
    setReplyBody("");
    setSending(false);
    fetchContacts();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="flex h-[80vh] gap-6">
      <div className="w-1/3 bg-black/30 border border-gray-800 rounded flex flex-col overflow-y-auto">
         <h2 className="text-xl font-syne text-electricCyan p-4 border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur">INBOX</h2>
         <div className="divide-y divide-gray-800">
           {contacts.map(c => (
              <div 
                key={c._id} 
                onClick={() => openContact(c)}
                className={`p-4 cursor-pointer hover:bg-white/5 transition-colors ${c.status === 'unread' ? 'border-l-2 border-neonViolet bg-neonViolet/5' : ''} ${selectedContact?._id === c._id ? 'bg-white/10' : ''}`}
              >
                 <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm truncate uppercase">{c.fullName}</span>
                    <span className="text-[10px] text-gray-500">{new Date(c.submittedAt).toLocaleDateString()}</span>
                 </div>
                 <p className="text-xs text-gray-400 truncate">{c.message}</p>
                 <p className={`text-[10px] mt-2 tracking-widest ${c.status === 'replied' ? 'text-green-500' : 'text-yellow-500'}`}>{c.status}</p>
              </div>
           ))}
         </div>
      </div>

      <div className="w-2/3 bg-black/30 border border-gray-800 rounded flex flex-col">
         {selectedContact ? (
           <>
             <div className="p-6 border-b border-gray-800">
                <h3 className="text-2xl font-bold font-syne text-white">{selectedContact.fullName}</h3>
                <p className="text-sm text-electricCyan font-jetbrains">{selectedContact.email} {selectedContact.phone && `| ${selectedContact.phone}`}</p>
             </div>
             
             <div className="p-6 flex-1 overflow-y-auto space-y-6">
                <div className="bg-white/5 p-4 rounded text-gray-300 font-inter text-sm whitespace-pre-wrap border border-white/10">
                   {selectedContact.message}
                </div>

                {selectedContact.replies && selectedContact.replies.map((reply: any, i: number) => (
                   <div key={i} className="ml-12 bg-neonViolet/10 p-4 rounded text-gray-200 font-inter text-sm whitespace-pre-wrap border border-neonViolet/30 relative">
                      <div className="absolute top-4 -left-3 w-3 h-px bg-neonViolet/30"></div>
                      <p className="text-xs text-neonViolet font-jetbrains mb-2">Reply sent on {new Date(reply.sentAt).toLocaleString()}</p>
                      {reply.body}
                   </div>
                ))}
             </div>

             <div className="p-6 border-t border-gray-800">
                <form onSubmit={sendReply} className="flex flex-col gap-2">
                   <textarea 
                     className="w-full h-24 bg-black border border-gray-700 p-3 text-sm focus:outline-none focus:border-neonViolet text-gray-300 transition-colors"
                     placeholder="Compose a secure reply via NodeMailer..."
                     value={replyBody}
                     onChange={e => setReplyBody(e.target.value)}
                     required
                   ></textarea>
                   <button disabled={sending} type="submit" className="self-end border border-neonViolet text-neonViolet px-6 py-2 hover:bg-neonViolet/20 disabled:opacity-50 text-sm font-jetbrains">
                     {sending ? "TRANSMITTING..." : "SEND"}
                   </button>
                </form>
             </div>
           </>
         ) : (
             <div className="flex-1 flex items-center justify-center font-jetbrains text-gray-500">
                SELECT_TRANSMISSION
             </div>
         )}
      </div>
    </div>
  );
}
