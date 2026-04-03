import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    skills: ['JavaScript (TypeScript)', 'Python', 'Java', 'C/C++', 'SQL'],
    color: 'from-cyan-400/20 to-cyan-900/20',
    borderColor: 'border-cyan-400/30',
    textColor: 'text-cyan-400',
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      'React.js',
      'React Native',
      'Next.js',
      'Node.js',
      'Express.js',
      'Redux',
      'Spring Boot',
      'PyTorch',
      'TensorFlow',
      'LangChain',
      'LangGraph',
    ],
    color: 'from-violet-400/20 to-violet-900/20',
    borderColor: 'border-violet-400/30',
    textColor: 'text-violet-400',
  },
  {
    title: 'Databases & Tools',
    skills: [
      'MongoDB',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Docker',
      'Git & GitHub',
      'AWS',
      'Firebase',
      'Hugging Face',
      'Postman',
      'Figma',
    ],
    color: 'from-amber-500/20 to-amber-900/20',
    borderColor: 'border-amber-500/30',
    textColor: 'text-amber-500',
  },
  {
    title: 'Networking & Real-Time',
    skills: ['WebRTC', 'Socket.io', 'WebSockets', 'REST APIs'],
    color: 'from-emerald-500/20 to-emerald-900/20',
    borderColor: 'border-emerald-500/30',
    textColor: 'text-emerald-500',
  },
];

export default function Toolbox() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="toolbox" className="relative min-h-screen py-24 z-10">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col gap-5 mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-[1px] bg-cyan-400" />
              <h2 className="text-cyan-400 font-mono tracking-widest uppercase text-sm">Developer.Toolbox</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
              Production-ready stack
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-500">
                across frontend, backend, AI, and real-time systems
              </span>
            </h3>
          </div>
          <p className="max-w-xl text-slate-400 text-base md:text-lg">
            A practical toolset for building polished products, scalable services, and collaborative engineering workflows.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: idx * 0.14 }}
              className={`glass-panel rounded-2xl p-8 border ${category.borderColor} relative overflow-hidden group min-h-[320px]`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <h3 className={`text-xl font-display font-bold mb-6 ${category.textColor}`}>
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.35, delay: idx * 0.14 + skillIndex * 0.04 }}
                      className="interactive rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 relative h-32 w-full overflow-hidden border-y border-white/5 flex items-center justify-between gap-4 px-3 md:px-8">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(34,211,238,0.05)_50%,transparent_100%)]" />
          {Array.from({ length: 7 }).map((_, index) => (
            <motion.div
              key={index}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.4,
              }}
              className="relative h-2 w-2 rounded-full bg-cyan-400/50"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
