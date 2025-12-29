import { Button } from "@/components/ui/button";
import { Terminal, Menu, Shield } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-6">
      <div className="max-w-7xl mx-auto">
        {/* Increased height (py-4) and stronger border */}
        <div className="rounded-3xl border border-white/15 bg-[#030712]/80 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="flex items-center justify-between px-8 py-5">
            
            {/* Logo Section - Bigger & Bolder */}
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl group-hover:shadow-[0_0_20px_rgba(37,99,235,0.5)] transition-all duration-300">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white uppercase">
                Code<span className="text-blue-500">Guardian</span>
              </span>
            </div>

            {/* Navigation Links - Bigger Text */}
            <div className="hidden lg:flex items-center gap-10">
              {["Features", "Technology", "Enterprise", "Docs"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-base font-semibold text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-200"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Action Buttons - More "Pop" */}
            <div className="flex items-center gap-6">
              <a href="#" className="hidden sm:block text-sm font-bold text-slate-400 hover:text-blue-400 transition-colors">
                Login
              </a>
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-500 text-white font-black px-8 h-12 rounded-2xl shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all hover:scale-110 active:scale-95"
              >
                GET STARTED
              </Button>
              
              <div className="lg:hidden text-white">
                <Menu className="w-8 h-8" />
              </div>
            </div>

          </div>
          
          {/* Animated Animated Bottom Border */}
          <div className="relative h-[2px] w-full bg-white/5">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-shimmer"></div>
          </div>
        </div>
      </div>
    </nav>
  );
}