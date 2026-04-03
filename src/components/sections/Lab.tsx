import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Cpu, Eye, Zap, Network, Activity } from 'lucide-react';
import { soundEngine } from '../../lib/sounds';

const EXPERIMENTS = [
  { 
    id: 'neural-vision', 
    title: 'Neural Vision Engine', 
    icon: Eye, 
    desc: 'Real-time object detection and spatial mapping using WebGL and TensorFlow.js. Processes video feeds at 60fps.',
    status: 'ACTIVE',
    metrics: { latency: '12ms', accuracy: '94.2%' },
    colorClasses: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-400',
      border: 'border-cyan-500/20',
      dot: 'bg-cyan-400'
    }
  },
  { 
    id: 'quantum-sync', 
    title: 'Quantum-State Sync', 
    icon: Network, 
    desc: 'Decentralized WebRTC communication network with sub-10ms latency. Features end-to-end encryption and mesh topology.',
    status: 'STABLE',
    metrics: { nodes: '1,024', uptime: '99.9%' },
    colorClasses: {
      bg: 'bg-violet-500/10',
      text: 'text-violet-400',
      border: 'border-violet-500/20',
      dot: 'bg-violet-400'
    }
  },
  { 
    id: 'holo-core', 
    title: 'Holographic UI Core', 
    icon: Zap, 
    desc: 'Three.js spatial computing interface for next-gen web experiences. Supports hand-tracking and gesture recognition.',
    status: 'BETA',
    metrics: { fps: '120', polys: '2.4M' },
    colorClasses: {
      bg: 'bg-amber-500/10',
      text: 'text-amber-500',
      border: 'border-amber-500/20',
      dot: 'bg-amber-500'
    }
  },
  { 
    id: 'agent-swarm', 
    title: 'Autonomous Agent Swarm', 
    icon: Cpu, 
    desc: 'Multi-agent LLM orchestration using LangGraph and FastAPI. Agents collaborate to solve complex reasoning tasks.',
    status: 'TRAINING',
    metrics: { agents: '8', tokens: '1.2M/s' },
    colorClasses: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-400',
      border: 'border-emerald-500/20',
      dot: 'bg-emerald-400'
    }
  },
];

export default function Lab() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="lab" className="relative min-h-screen py-24 z-10 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-[1px] bg-cyan-400" />
          <h2 className="text-cyan-400 font-mono tracking-widest uppercase text-sm flex items-center gap-2">
            <Activity size={16} className="animate-pulse" /> System.Lab_Mode
          </h2>
        </div>

        <div className="mb-16">
          <h3 className="text-4xl md:text-5xl font-display font-bold mb-4">Experimental <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-400">Prototypes</span></h3>
          <p className="text-slate-400 max-w-2xl text-lg font-light">
            A collection of experimental concepts, proof-of-concepts, and bleeding-edge web technologies. These are not production-ready, but they push the boundaries of what's possible in the browser.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIMENTS.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onMouseEnter={() => soundEngine.playLabHover()}
              className="interactive group relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent overflow-hidden"
            >
              {/* Inner container */}
              <div className="relative h-full bg-slate-950/80 backdrop-blur-xl rounded-2xl p-8 border border-white/5 group-hover:border-cyan-500/30 transition-colors overflow-hidden">
                
                {/* Scanning line */}
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-2xl">
                  <div className="w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.8)] absolute top-0 -translate-y-full group-hover:animate-[scan_2s_ease-in-out_infinite]" />
                </div>

                {/* Dot Pattern Background */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] z-0 opacity-30 group-hover:opacity-60 transition-opacity duration-500" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-8">
                    <div className={`p-4 rounded-xl ${exp.colorClasses.bg} ${exp.colorClasses.text} border ${exp.colorClasses.border} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <exp.icon size={28} />
                    </div>
                    <div className="flex flex-col items-end">
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playLabInitialize();
                        }}
                        className="interactive flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-none"
                      >
                        <span className={`w-2 h-2 rounded-full ${exp.colorClasses.dot} animate-pulse`} />
                        <span className={`text-[10px] font-mono ${exp.colorClasses.text} tracking-widest`}>{exp.status}</span>
                      </button>
                      <div className="font-mono text-[10px] text-slate-600 mt-1">
                        {formatTelemetryToken(exp.id)}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{exp.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">{exp.desc}</p>

                  {/* Metrics Footer */}
                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    {Object.entries(exp.metrics).map(([key, value]) => (
                      <div key={key} className="flex flex-col">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">{key}</span>
                        <span className="text-sm font-mono text-slate-200">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function formatTelemetryToken(seed: string) {
  let hash = 0;

  for (const character of seed) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  return `0x${hash.toString(16).toUpperCase().padStart(6, '0').slice(0, 6)}`;
}
