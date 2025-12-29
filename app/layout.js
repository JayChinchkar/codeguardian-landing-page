import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CodeGuardian AI | Secure Your Code",
  description: "Advanced AI-based static code analysis for modern developers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#020617]`}
      >
        {/* The Navbar now floats over the dark background */}
        <Navbar />
        
        {/* pt-32 ensures your hero content starts below the floating navbar */}
        <main className="pt-32">
          {children}
        </main>
      </body>
    </html>
  );
}