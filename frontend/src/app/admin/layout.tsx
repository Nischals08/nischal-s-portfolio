"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "About", path: "/admin/about" },
  { name: "Education", path: "/admin/education" },
  { name: "Experience", path: "/admin/experience" },
  { name: "Projects", path: "/admin/projects" },
  { name: "Research", path: "/admin/research" },
  { name: "Certificates", path: "/admin/certificates" },
  { name: "Resume", path: "/admin/resume" },
  { name: "Inbox", path: "/admin/inbox" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token && pathname !== "/admin") {
      router.push("/admin");
    } else {
      setIsAuthenticated(true);
    }
  }, [pathname, router]);

  if (isAuthenticated === null) return <div className="h-screen bg-darkBg text-electricCyan flex items-center justify-center font-jetbrains">INITIALIZING_SECURE_LINK...</div>;

  if (pathname === "/admin") {
     return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-darkBg text-white flex font-inter">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 flex flex-col bg-black/50 overflow-y-auto">
        <div className="p-6 border-b border-gray-800">
          <h1 className="font-syne font-bold text-xl text-electricCyan leading-tight">SYS_ADMIN</h1>
          <p className="font-jetbrains text-xs text-neonViolet mt-1">Oversight Protocol</p>
        </div>
        <nav className="flex-1 p-4 space-y-2 font-jetbrains text-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.name} href={item.path} className={`block px-4 py-3 rounded border transition-colors ${isActive ? 'bg-neonViolet/20 border-neonViolet text-white shadow-neonViolet' : 'border-transparent text-gray-400 hover:text-white hover:border-white/10 hover:bg-white/5'}`}>
                {item.name}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-gray-800">
           <button 
             onClick={() => { localStorage.removeItem("adminToken"); router.push("/admin"); }}
             className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-500/10 rounded font-jetbrains border border-transparent hover:border-red-500/50 transition-colors"
           >
             [ TERMINATE ]
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto max-h-screen relative p-8">
         <div className="max-w-6xl mx-auto space-y-8">
            {children}
         </div>
      </main>
    </div>
  );
}
