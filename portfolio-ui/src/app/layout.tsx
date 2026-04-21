import type { Metadata } from "next";
import { Inter, Orbitron, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Nischal S | Secure Edge AI Portfolio",
  description: "Cybersecurity, Embedded Systems, and AI professional portfolio setup.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${orbitron.variable} ${syne.variable} ${jetbrains.variable} font-sans antialiased text-[#ededed]`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
