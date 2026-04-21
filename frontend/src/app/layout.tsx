import type { Metadata } from "next";
import { Inter, Orbitron, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Nischal S | Secure Edge AI Portfolio",
  description: "Building intelligent, secure and scalable cyber-physical systems for real-world Industry 4.0 and smart mobility applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${orbitron.variable} ${syne.variable} ${jetbrains.variable} font-inter antialiased`}>
        {children}
      </body>
    </html>
  );
}
