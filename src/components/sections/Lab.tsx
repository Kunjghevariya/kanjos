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
      dot: 'bg-cyan-400',
    },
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
      dot: 'bg-violet-400',
    },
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
      dot: 'bg-amber-500',
    },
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
      dot: 'bg-emerald-400',
    },
  },
];

export default function Lab() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="lab" className="relative z-10 min-h-screen overflow-hidden py-24">
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] bg-[size:40px_40px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="mb-8 flex items-center gap-4">
          <div className="h-[1px] w-12 bg-cyan-400" />
          <h2 className="flex items-center gap-2 font-mono text-sm tracking-widest text-cyan-400 uppercase">
            <Activity size={16} className="animate-pulse" /> System.Lab_Mode
          </h2>
        </div>

        <div className="mb-16">
          <h3 className="font-display mb-4 text-4xl font-bold md:text-5xl">
            Experimental{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
              Prototypes
            </span>
          </h3>
          <p className="max-w-2xl text-lg font-light text-slate-400">
            A collection of experimental concepts, proof-of-concepts, and bleeding-edge web
            technologies. These are not production-ready, but they push the boundaries of what's
            possible in the browser.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {EXPERIMENTS.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onMouseEnter={() => soundEngine.playLabHover()}
              className="interactive group relative overflow-hidden rounded-2xl bg-gradient-to-b from-white/10 to-transparent p-[1px]"
            >
              {/* Inner container */}
              <div className="relative h-full overflow-hidden rounded-2xl border border-white/5 bg-slate-950/80 p-8 backdrop-blur-xl transition-colors group-hover:border-cyan-500/30">
                {/* Scanning line */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-2xl">
                  <div className="absolute top-0 h-[2px] w-full -translate-y-full bg-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.8)] group-hover:animate-[scan_2s_ease-in-out_infinite]" />
                </div>

                {/* Dot Pattern Background */}
                <div className="absolute inset-0 z-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30 transition-opacity duration-500 group-hover:opacity-60" />

                <div className="relative z-10 flex h-full flex-col">
                  {/* Header */}
                  <div className="mb-8 flex items-start justify-between">
                    <div
                      className={`rounded-xl p-4 ${exp.colorClasses.bg} ${exp.colorClasses.text} border ${exp.colorClasses.border} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <exp.icon size={28} />
                    </div>
                    <div className="flex flex-col items-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundEngine.playLabInitialize();
                        }}
                        className="interactive flex cursor-none items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 transition-colors hover:bg-white/10"
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${exp.colorClasses.dot} animate-pulse`}
                        />
                        <span
                          className={`font-mono text-[10px] ${exp.colorClasses.text} tracking-widest`}
                        >
                          {exp.status}
                        </span>
                      </button>
                      <div className="mt-1 font-mono text-[10px] text-slate-600">
                        {formatTelemetryToken(exp.id)}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="font-display mb-3 text-2xl font-bold text-white transition-colors group-hover:text-cyan-400">
                    {exp.title}
                  </h4>
                  <p className="mb-8 flex-grow text-sm leading-relaxed text-slate-400">
                    {exp.desc}
                  </p>

                  {/* Metrics Footer */}
                  <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                    {Object.entries(exp.metrics).map(([key, value]) => (
                      <div key={key} className="flex flex-col">
                        <span className="mb-1 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                          {key}
                        </span>
                        <span className="font-mono text-sm text-slate-200">{value}</span>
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
