import React, { ReactNode } from "react";
import {
  ArrowRight,
  Brain,
  Zap,
  Target,
  ShieldCheck,
  ChevronRight,
  BarChart3,
  Fingerprint,
  Sparkles,
  Activity,
  Layers,
  LucideIcon,
} from "lucide-react";

// --- Types ---

interface PathCardProps {
  title: string;
  focus: string;
  category: string;
  index: number;
  span?: string;
}

interface FeatureItem {
  icon: React.ReactElement;
  title: string;
  desc: string;
}

// --- Components ---

const Nav: React.FC = () => (
  <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 rounded-2xl border border-white/[0.08] bg-black/40 backdrop-blur-xl px-6 py-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative w-7 h-7 bg-white rounded-lg flex items-center justify-center rotate-45 group-hover:rotate-[225deg] transition-all duration-700">
          <div className="w-1.5 h-1.5 bg-black rounded-full -rotate-45" />
        </div>
        <span className="text-[11px] font-black tracking-[0.3em] uppercase text-white">
          KindMind
        </span>
      </div>

      <div className="hidden md:flex items-center gap-10 text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">
        <a href="#paths" className="hover:text-white transition-colors">
          Curriculum
        </a>
        <a href="#ai" className="hover:text-white transition-colors">
          Neural AI
        </a>
        <a href="#privacy" className="hover:text-white transition-colors">
          Privacy
        </a>
      </div>

      <button className="px-4 py-2 bg-white text-black text-[10px] font-bold rounded-lg hover:bg-zinc-200 transition-all active:scale-95 shadow-lg shadow-white/10">
        Get App for IOS & Android
      </button>
    </div>
  </nav>
);

const PathCard: React.FC<PathCardProps> = ({
  title,
  focus,
  index,
  span = "col-span-1",
}) => (
  <div
    className={`group relative p-8 rounded-[2rem] border border-white/[0.06] bg-gradient-to-b from-zinc-900/50 to-transparent hover:border-white/20 transition-all duration-500 ${span}`}
  >
    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-40 transition-opacity">
      <Activity size={40} strokeWidth={1} />
    </div>
    <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-bold mb-8 block">
      Phase 0{index + 1}
    </span>
    <h3 className="text-2xl font-medium mb-4 text-white tracking-tight">
      {title}
    </h3>
    <p className="text-zinc-500 text-sm leading-relaxed mb-10 max-w-[240px]">
      {focus}
    </p>
    <div className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300">
      Explore Architecture{" "}
      <ArrowRight
        size={14}
        className="ml-2 group-hover:translate-x-2 transition-transform"
      />
    </div>
  </div>
);

export default function KindMindRedesign(): React.ReactElement {
  const visualizerData: number[] = [0.4, 0.7, 0.2, 0.9, 0.5, 0.8, 0.3, 0.6];

  const features: FeatureItem[] = [
    {
      icon: <Zap size={18} />,
      title: "Latency Zero",
      desc: "Edge-computed neural shifts",
    },
    {
      icon: <ShieldCheck size={18} />,
      title: "Private Core",
      desc: "On-device data processing",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-400 antialiased selection:bg-white selection:text-black font-sans overflow-x-hidden">
      <Nav />

      {/* Hero Section */}
      <header className="relative pt-64 pb-40 px-8 max-w-7xl mx-auto">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-[-5%] w-[40%] h-[40%] bg-purple-500/5 blur-[140px] rounded-full" />

        <div className="relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-12 backdrop-blur-md">
            <Sparkles size={12} className="text-blue-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300">
              Neural Synthesis v2.0
            </span>
          </div>
          <h1 className="text-7xl md:text-[110px] font-semibold tracking-tighter mb-12 leading-[0.85] text-white">
            Design for <br />
            <span className="bg-gradient-to-b from-white to-zinc-600 bg-clip-text text-transparent italic font-serif">
              neuro-diversity.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mb-14 leading-relaxed font-light">
            A high-fidelity learning ecosystem that auto-scales complexity based
            on your specific cognitive signature. Built for ADHD, Autism, and
            Dyslexia.
          </p>
        </div>
      </header>

      {/* Grid Section */}
      <section id="paths" className="px-8 py-32 relative">
        <div className="max-w-7xl mx-auto">
          <div className="mb-24">
            <h2 className="text-[12px] font-black uppercase tracking-[0.5em] text-zinc-700 mb-6">
              Modalities
            </h2>
            <div className="h-[1px] w-24 bg-gradient-to-r from-zinc-700 to-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PathCard
              index={0}
              category="Visual"
              title="Dyslexia"
              focus="Visual-spatial decoding with high-contrast anchors."
              span="md:col-span-2"
            />
            <PathCard
              index={1}
              category="Executive"
              title="ADHD"
              focus="Micro-reward loops and dopamine-optimized pacing."
            />
            <PathCard
              index={2}
              category="Spatial"
              title="Dyscalculia"
              focus="Geometric logic frameworks for abstract math."
            />
            <PathCard
              index={3}
              category="Sensory"
              title="Autism"
              focus="Low-friction interfaces with predictable flow."
              span="md:col-span-2"
            />
          </div>
        </div>
      </section>

      {/* AI Visualizer Section */}
      <section id="ai" className="py-40 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative aspect-square rounded-[3rem] border border-white/10 bg-zinc-900/40 p-12 backdrop-blur-2xl">
              <div className="flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <Layers className="text-white" size={24} />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">
                      Neural Load
                    </p>
                    <p className="text-xl font-mono text-white">42.8%</p>
                  </div>
                </div>

                <div className="flex items-end justify-center gap-2 h-32">
                  {visualizerData.map((h, i) => (
                    <div
                      key={i}
                      className="w-full bg-gradient-to-t from-blue-500 to-white rounded-full transition-all duration-700 ease-in-out hover:scale-y-110"
                      style={{ height: `${h * 100}%` }}
                    />
                  ))}
                </div>

                <div className="p-6 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md">
                  <p className="text-[10px] text-zinc-400 mb-2 uppercase font-bold tracking-widest">
                    AI Observation
                  </p>
                  <p className="text-sm text-zinc-200 font-light">
                    "Transitioning to Visual-Spatial mode. Processing friction
                    detected in textual block."
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <h2 className="text-5xl font-medium tracking-tight text-white leading-tight">
              An AI that <br />
              <span className="text-zinc-600">feels the friction.</span>
            </h2>
            <p className="text-xl text-zinc-500 font-light leading-relaxed">
              Lumi monitors 140+ behavioral data points—from dwell time to
              scroll velocity—to real-time adjust the information density of
              your screen.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
              {features.map((feature, i) => (
                <div key={i} className="space-y-3">
                  <div className="text-white bg-white/5 w-fit p-3 rounded-xl border border-white/10">
                    {feature.icon}
                  </div>
                  <h4 className="text-sm font-bold text-zinc-200 uppercase tracking-wider">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] bg-zinc-950 pt-32 pb-16 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center rotate-45" />
              <span className="text-lg font-black tracking-tighter text-white">
                KindMind
              </span>
            </div>
            <p className="text-xs text-zinc-600 tracking-[0.2em] uppercase">
              The Future of Neural Equity
            </p>
          </div>

          <div className="flex gap-8 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-white transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
