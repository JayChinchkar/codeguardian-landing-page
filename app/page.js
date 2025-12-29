import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Zap, BarChart3, Code2, ArrowRight, Terminal, Lock, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-[#020617] text-white selection:bg-blue-500/30">
      
      {/* 1. HERO SECTION WITH MESH GRADIENT */}
      <section className="relative w-full py-24 lg:py-40 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-blue-300 mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Security Reimagined</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1]">
            Secure your code with <br />
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent drop-shadow-sm">
              Intelligence.
            </span>
          </h1>

          <p className="max-w-[800px] mx-auto text-lg md:text-xl text-slate-400 mb-12 leading-relaxed font-light">
            Max out your security. CodeGuardian uses advanced <span className="text-white font-medium">RNN+GNN models</span> to detect vulnerabilities before they reach production. Static analysis, evolved.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-24">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white px-10 h-14 text-lg font-bold rounded-2xl transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]">
              Start Scanning Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 px-10 h-14 text-lg font-bold rounded-2xl backdrop-blur-md">
              View Documentation
            </Button>
          </div>

          {/* Glassmorphism Mockup */}
          <div className="relative mx-auto max-w-6xl group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative rounded-2xl border border-white/10 bg-[#0f172a]/80 backdrop-blur-xl p-4 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between mb-4 px-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] text-slate-500 font-mono uppercase tracking-widest">System Engine v2.04</div>
              </div>
              <div className="rounded-lg bg-[#020617] aspect-video flex flex-col items-center justify-center border border-white/5 relative overflow-hidden">
                {/* Simulated Code Scan */}
                <div className="absolute inset-0 p-6 font-mono text-xs text-blue-400/30 text-left overflow-hidden select-none">
                  {`> initializing neural_engine...
> scanning src/auth/service.js...
> vulnerability detected: SQL_INJECTION (high)
> checking branch: main...
> applying gnn_graph_analysis...`}
                </div>
                <div className="relative z-10 flex flex-col items-center gap-6">
                   <div className="w-20 h-20 rounded-full border-b-4 border-blue-500 animate-spin flex items-center justify-center">
                      <Lock className="w-8 h-8 text-blue-400 animate-pulse" />
                   </div>
                   <div className="text-center">
                     <p className="text-blue-400 font-bold text-xl tracking-widest uppercase">Deep Scan Active</p>
                     <p className="text-slate-500 text-sm mt-1 font-mono">Analyzing Repository Infrastructure...</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION (DARK GRID) */}
      <section id="features" className="w-full py-32 bg-[#020617] relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="text-left">
              <h2 className="text-4xl md:text-6xl font-black mb-6">Powerful <br/>Anatures.</h2>
              <div className="h-1.5 w-24 bg-blue-600 rounded-full"></div>
            </div>
            <p className="text-slate-400 max-w-md text-lg leading-relaxed">
              We've built a suite of tools that integrate directly into your workflow, making security a habit, not a chore.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={<ShieldCheck className="w-8 h-8 text-blue-400" />}
              title="Vulnerability Detection"
              desc="Real-time scanning for SQL injection, XSS, and broken authentication via GNN."
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-amber-400" />}
              title="Instant Feedback"
              desc="Get results in seconds with our highly optimized RNN processing engine."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-8 h-8 text-emerald-400" />}
              title="Advanced Metrics"
              desc="Visualize code health with interactive heatmaps and scorecards."
            />
            <FeatureCard 
              icon={<Code2 className="w-8 h-8 text-indigo-400" />}
              title="Git Integration"
              desc="Seamless GitHub & GitLab PR scanning with automated security comments."
            />
          </div>
        </div>
      </section>

      {/* 3. CRAZY CTA SECTION */}
      <section className="w-full py-32 px-4">
        <div className="container mx-auto max-w-6xl relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-blue-700 to-indigo-900 p-12 lg:p-24 shadow-[0_0_100px_rgba(37,99,235,0.2)]">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10 flex flex-col items-center text-center">
            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter">
              Ready to secure <br/>your codebase?
            </h2>
            <p className="text-blue-100 mb-12 text-xl max-w-2xl font-light">
              Join the elite developers shipping safer code. Start your free analysis in under 2 minutes. No credit card required.
            </p>
            <Button size="lg" className="bg-white text-blue-900 hover:bg-slate-100 px-16 h-16 text-xl font-black rounded-2xl shadow-2xl transition-all hover:scale-105">
              GET STARTED FREE
            </Button>
          </div>
        </div>
      </section>

      {/* 4. MODERN FOOTER */}
      <footer className="w-full py-20 bg-[#020617] border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
            <div className="col-span-1 md:col-span-2">
              <div className="text-3xl font-black tracking-tighter mb-6">
                CODE<span className="text-blue-500 text-shadow-glow">GUARDIAN_</span>
              </div>
              <p className="text-slate-500 text-lg max-w-sm">
                Advanced AI-powered security for modern software teams. Building the future of secure code.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Platform</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-blue-400 transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-sm font-mono">
            <p>© {new Date().getFullYear()} CODEGUARDIAN AI. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6">
               <span className="hover:text-white cursor-pointer transition-colors">TWITTER / X</span>
               <span className="hover:text-white cursor-pointer transition-colors">GITHUB</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="group relative p-8 rounded-3xl border border-white/5 bg-white/5 hover:bg-white/[0.08] transition-all duration-500 backdrop-blur-sm overflow-hidden">
      <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all"></div>
      <div className="relative z-10">
        <div className="mb-6 inline-block p-4 rounded-2xl bg-[#020617] border border-white/10 group-hover:scale-110 transition-transform duration-500">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
        <p className="text-slate-400 leading-relaxed font-light">{desc}</p>
      </div>
    </div>
  );
}