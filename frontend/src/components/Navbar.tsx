"use client";
import React from 'react';

const links = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Research', href: '#research' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glassmorphism bg-black/40 border-b border-white/10 text-white font-jetbrains text-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="font-orbitron font-bold text-lg neon-text-violet">
          NISCHAL_S
        </a>
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative group transition-colors hover:text-electricCyan"
            >
              <span className="opacity-0 group-hover:opacity-100 absolute -bottom-1 left-0 w-full h-[2px] bg-electricCyan transition-opacity duration-300 shadow-[0_0_8px_#00f5ff]"></span>
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
