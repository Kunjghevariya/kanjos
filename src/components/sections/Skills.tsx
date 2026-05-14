import { useRef } from 'react';
import { motion, useAnimationFrame } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import {
  Database,
  Server,
  Cpu,
  Code2,
  Cloud,
  BrainCircuit,
  Globe,
  Layers,
  Terminal,
  Network,
} from 'lucide-react';
import { soundEngine } from '../../lib/sounds';

const ORBITS = [
  {
    radius: 140,
    speed: 0.0008,
    color: 'cyan',
    items: [
      { label: 'JavaScript', icon: Code2 },
      { label: 'TypeScript', icon: Code2 },
      { label: 'Python', icon: Terminal },
      { label: 'C++', icon: Terminal },
    ],
  },
  {
    radius: 240,
    speed: -0.0005,
    color: 'violet',
    items: [
      { label: 'Node.js', icon: Server },
      { label: 'Express', icon: Server },
      { label: 'FastAPI', icon: Server },
      { label: 'React', icon: Globe },
      { label: 'Next.js', icon: Globe },
    ],
  },
  {
    radius: 340,
    speed: 0.0003,
    color: 'emerald',
    items: [
      { label: 'MongoDB', icon: Database },
      { label: 'PostgreSQL', icon: Database },
      { label: 'Redis', icon: Database },
      { label: 'WebRTC', icon: Network },
      { label: 'Socket.io', icon: Network },
    ],
  },
  {
    radius: 440,
    speed: -0.0002,
    color: 'amber',
    items: [
      { label: 'PyTorch', icon: BrainCircuit },
      { label: 'TensorFlow', icon: BrainCircuit },
      { label: 'LangChain', icon: BrainCircuit },
      { label: 'AWS', icon: Cloud },
      { label: 'Docker', icon: Layers },
      { label: 'Git', icon: Terminal },
    ],
  },
];

const OrbitNode = ({ radius, speed, angleOffset, label, icon: Icon, color }: any) => {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((t) => {
    if (!ref.current) return;
    const angle = t * speed + angleOffset;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    ref.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  });

  return (
    <div
      ref={ref}
      className="interactive group absolute top-1/2 left-1/2 z-20 flex cursor-none flex-col items-center justify-center"
      onMouseEnter={() => soundEngine.playHover()}
    >
      <div
        className={`h-12 w-12 rounded-full border bg-slate-950 border-${color}-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(var(--color-${color}-500),0.3)] group-hover:scale-125 group-hover:bg-${color}-500/20 transition-all duration-300`}
      >
        <Icon size={20} className={`text-${color}-400`} />
      </div>
      <span
        className={`pointer-events-none absolute top-full mt-2 rounded border border-white/5 bg-slate-950/80 px-2 py-1 font-mono text-xs whitespace-nowrap text-slate-300 opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100`}
      >
        {label}
      </span>
    </div>
  );
};

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="relative z-10 min-h-screen overflow-hidden py-24">
      <div className="relative mx-auto w-full max-w-7xl px-6">
        <div className="relative z-30 mb-16 flex items-center gap-4">
          <div className="h-[1px] w-12 bg-violet-400" />
          <h2 className="font-mono text-sm tracking-widest text-violet-400 uppercase">
            System.Capabilities
          </h2>
        </div>

        <div
          ref={ref}
          className="relative mt-10 flex h-[400px] w-full items-center justify-center overflow-hidden sm:h-[500px] md:h-[700px] md:overflow-visible lg:h-[800px]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-0 w-0 -translate-x-1/2 -translate-y-1/2 scale-[0.4] items-center justify-center sm:scale-[0.55] md:scale-[0.8] lg:scale-100">
            {/* Central Core */}
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : { scale: 0 }}
              transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
              className="interactive absolute z-30 flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-cyan-400 bg-slate-950 shadow-[0_0_50px_rgba(34,211,238,0.5)]"
              onMouseEnter={() => soundEngine.playHover()}
            >
              <Cpu size={32} className="mb-2 animate-pulse text-cyan-400" />
              <span className="text-center font-mono text-[10px] leading-tight font-bold text-cyan-400">
                FULL-STACK
                <br />
                AI CORE
              </span>
            </motion.div>

            {/* Orbital Rings and Nodes */}
            {inView &&
              ORBITS.map((orbit, orbitIdx) => (
                <div
                  key={orbitIdx}
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  {/* Ring */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: orbitIdx * 0.2 }}
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10`}
                    style={{ width: orbit.radius * 2, height: orbit.radius * 2 }}
                  />

                  {/* Nodes */}
                  {orbit.items.map((item, itemIdx) => {
                    const angleOffset = ((Math.PI * 2) / orbit.items.length) * itemIdx;
                    return (
                      <OrbitNode
                        key={item.label}
                        radius={orbit.radius}
                        speed={orbit.speed}
                        angleOffset={angleOffset}
                        label={item.label}
                        icon={item.icon}
                        color={orbit.color}
                      />
                    );
                  })}
                </div>
              ))}

            {/* Background Glow */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
