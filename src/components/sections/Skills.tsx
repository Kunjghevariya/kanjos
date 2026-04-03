import { useRef } from 'react';
import { motion, useAnimationFrame } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Database, Server, Cpu, Code2, Cloud, BrainCircuit, Globe, Layers, Terminal, Network } from 'lucide-react';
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
      { label: 'C++', icon: Terminal }
    ]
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
      { label: 'Next.js', icon: Globe }
    ]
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
      { label: 'Socket.io', icon: Network }
    ]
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
      { label: 'Git', icon: Terminal }
    ]
  }
];

const OrbitNode = ({ radius, speed, angleOffset, label, icon: Icon, color }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  
  useAnimationFrame((t) => {
    if (!ref.current) return;
    const angle = (t * speed) + angleOffset;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    ref.current.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  });

  return (
    <div 
      ref={ref} 
      className="absolute top-1/2 left-1/2 flex flex-col items-center justify-center interactive group cursor-none z-20" 
      onMouseEnter={() => soundEngine.playHover()}
    >
      <div className={`w-12 h-12 rounded-full bg-slate-950 border border-${color}-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(var(--color-${color}-500),0.3)] group-hover:scale-125 group-hover:bg-${color}-500/20 transition-all duration-300`}>
        <Icon size={20} className={`text-${color}-400`} />
      </div>
      <span className={`mt-2 text-xs font-mono text-slate-300 bg-slate-950/80 px-2 py-1 rounded backdrop-blur-sm border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap absolute top-full pointer-events-none`}>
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
    <section id="skills" className="relative min-h-screen py-24 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full relative">
        <div className="flex items-center gap-4 mb-16 relative z-30">
          <div className="w-12 h-[1px] bg-violet-400" />
          <h2 className="text-violet-400 font-mono tracking-widest uppercase text-sm">System.Capabilities</h2>
        </div>

        <div ref={ref} className="relative w-full h-[400px] sm:h-[500px] md:h-[700px] lg:h-[800px] flex items-center justify-center mt-10 overflow-hidden md:overflow-visible">
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.4] sm:scale-[0.55] md:scale-[0.8] lg:scale-100 flex items-center justify-center w-0 h-0">
            {/* Central Core */}
            <motion.div 
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : { scale: 0 }}
              transition={{ type: 'spring', bounce: 0.5, duration: 1 }}
              className="absolute z-30 flex flex-col items-center justify-center w-32 h-32 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-[0_0_50px_rgba(34,211,238,0.5)] interactive"
              onMouseEnter={() => soundEngine.playHover()}
            >
              <Cpu size={32} className="text-cyan-400 mb-2 animate-pulse" />
              <span className="text-[10px] font-mono text-cyan-400 font-bold text-center leading-tight">FULL-STACK<br/>AI CORE</span>
            </motion.div>

            {/* Orbital Rings and Nodes */}
            {inView && ORBITS.map((orbit, orbitIdx) => (
              <div key={orbitIdx} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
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
                  const angleOffset = (Math.PI * 2 / orbit.items.length) * itemIdx;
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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none z-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
