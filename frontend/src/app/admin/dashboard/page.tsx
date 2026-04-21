"use client";
import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [visitors, setVisitors] = useState<any[]>([]);

  useEffect(() => {
     const token = localStorage.getItem("adminToken");
     fetch("http://localhost:5000/api/analytics/summary", { headers: { Authorization: `Bearer ${token}` } })
       .then(res => res.json())
       .then(data => setStats(data));

     fetch("http://localhost:5000/api/analytics/visitors", { headers: { Authorization: `Bearer ${token}` } })
       .then(res => res.json())
       .then(data => setVisitors(data));
  }, []);

  if (!stats) return <div className="text-electricCyan font-jetbrains">VERIFYING_METRICS...</div>;

  return (
    <div className="space-y-8">
       <h2 className="text-3xl font-syne text-electricCyan">ANALYTICS_OVERVIEW</h2>

       {/* Top Metrics */}
       <div className="grid grid-cols-3 gap-6">
          <div className="bg-black/40 border border-gray-800 p-6 rounded-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-16 h-16 bg-neonViolet opacity-10 rounded-bl-full"></div>
             <p className="text-xs text-gray-400 font-jetbrains mb-1">TOTAL_VISITS</p>
             <p className="text-4xl font-bold font-syne text-white">{stats.totalVisits}</p>
          </div>
          <div className="bg-black/40 border border-gray-800 p-6 rounded-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-16 h-16 bg-neonCyan opacity-10 rounded-bl-full"></div>
             <p className="text-xs text-gray-400 font-jetbrains mb-1">UNIQUE_VISITORS</p>
             <p className="text-4xl font-bold font-syne text-white">{stats.uniqueVisitors}</p>
          </div>
          <div className="bg-black/40 border border-gray-800 p-6 rounded-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-16 h-16 bg-electricCyan opacity-10 rounded-bl-full"></div>
             <p className="text-xs text-gray-400 font-jetbrains mb-1">RESUME_DOWNLOADS</p>
             <p className="text-4xl font-bold font-syne text-white">{stats.resumeDownloads}</p>
          </div>
       </div>

       {/* View Counts Chart */}
       <div className="bg-black/40 border border-gray-800 p-6 rounded-lg h-80">
          <h3 className="text-sm font-jetbrains text-electricCyan mb-4">SECTION_HEATMAP (Views)</h3>
          <ResponsiveContainer width="100%" height="100%">
             <BarChart data={stats.sectionViews.map((s:any) => ({ name: s._id, views: s.count }))}>
                <XAxis dataKey="name" stroke="#666" tick={{fill: '#888', fontSize: 12}} />
                <YAxis stroke="#666" tick={{fill: '#888', fontSize: 12}} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#000', borderColor: '#7B2FFF'}} />
                <Bar dataKey="views" fill="#7B2FFF" radius={[4, 4, 0, 0]} />
             </BarChart>
          </ResponsiveContainer>
       </div>

       {/* Visitor Table */}
       <div className="bg-black/40 border border-gray-800 p-6 rounded-lg">
          <h3 className="text-sm font-jetbrains text-electricCyan mb-4">RECENT_CONNECTIONS</h3>
          <div className="overflow-x-auto">
             <table className="w-full text-left font-inter text-sm text-gray-300">
                <thead className="bg-white/5 text-gray-400">
                   <tr>
                      <th className="p-3">IP (Hashed)</th>
                      <th className="p-3">Location</th>
                      <th className="p-3">Device & Browser</th>
                      <th className="p-3">Timestamp</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                   {visitors.map(v => (
                      <tr key={v._id} className="hover:bg-white/5 transition-colors">
                         <td className="p-3 font-jetbrains text-xs truncate max-w-[150px]">{v.hashedIp}</td>
                         <td className="p-3">{v.city !== 'Unknown' ? `${v.city}, ${v.country}` : 'Local/Classified'}</td>
                         <td className="p-3 text-xs capitalize text-gray-400">{v.deviceType} | {(v.browser).substring(0,40)}</td>
                         <td className="p-3 text-neonViolet font-jetbrains text-xs">{new Date(v.timestamp).toLocaleString()}</td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>

    </div>
  );
}
