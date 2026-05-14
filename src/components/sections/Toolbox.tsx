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
    <section id="toolbox" className="relative z-10 min-h-screen py-24">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-cyan-400" />
              <h2 className="font-mono text-sm tracking-widest text-cyan-400 uppercase">
                Developer.Toolbox
              </h2>
            </div>
            <h3 className="font-display text-4xl font-bold text-white md:text-5xl">
              Production-ready stack
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-400 to-amber-500 bg-clip-text text-transparent">
                across frontend, backend, AI, and real-time systems
              </span>
            </h3>
          </div>
          <p className="max-w-xl text-base text-slate-400 md:text-lg">
            A practical toolset for building polished products, scalable services, and collaborative
            engineering workflows.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: idx * 0.14 }}
              className={`glass-panel rounded-2xl border p-8 ${category.borderColor} group relative min-h-[320px] overflow-hidden`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-50 transition-opacity duration-500 group-hover:opacity-100`}
              />

              <div className="relative z-10">
                <h3 className={`font-display mb-6 text-xl font-bold ${category.textColor}`}>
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

        <div className="relative mt-24 flex h-32 w-full items-center justify-between gap-4 overflow-hidden border-y border-white/5 px-3 md:px-8">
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
