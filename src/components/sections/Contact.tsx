import { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';
import { soundEngine } from '../../lib/sounds';

export default function Contact() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ type: 'input' | 'output', text: string }[]>([
    { type: 'output', text: 'KUNJ_OS COMMUNICATION PROTOCOL INITIATED.' },
    { type: 'output', text: 'Type "help" for available commands or enter your message directly.' }
  ]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      soundEngine.playSubmit();
      const newHistory = [...history, { type: 'input' as const, text: input }];
      
      let response = '';
      const cmd = input.trim().toLowerCase();
      
      if (cmd === 'help') {
        response = 'Available commands: help, clear, email, github, linkedin';
      } else if (cmd === 'clear') {
        setHistory([]);
        setInput('');
        return;
      } else if (cmd === 'email') {
        response = 'Opening secure channel to: kunj.ghevariya@gmail.com';
        setTimeout(() => window.location.href = 'mailto:kunj.ghevariya@gmail.com', 1000);
      } else if (cmd === 'github') {
        response = 'Redirecting to GitHub...';
      } else if (cmd === 'linkedin') {
        response = 'Redirecting to LinkedIn...';
      } else {
        response = `Message logged. Awaiting transmission... [Simulation only]`;
      }

      setHistory([...newHistory, { type: 'output', text: response }]);
      setInput('');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSubmit();
  };

  return (
    <section id="contact" className="relative min-h-screen py-24 z-10 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto px-6 w-full">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-[1px] bg-cyan-400" />
          <h2 className="text-cyan-400 font-mono tracking-widest uppercase text-sm">System.Comms</h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel rounded-xl overflow-hidden border border-white/10 shadow-2xl"
        >
          {/* Terminal Header */}
          <div className="bg-slate-900 px-4 py-3 border-b border-white/5 flex items-center gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex items-center gap-2 text-slate-500 font-mono text-xs">
              <Terminal size={14} />
              <span>root@kunj-os:~</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-6 h-[400px] overflow-y-auto font-mono text-sm flex flex-col gap-2" onClick={() => document.getElementById('terminal-input')?.focus()}>
            {history.map((line, i) => (
              <div key={i} className={`${line.type === 'input' ? 'text-cyan-400' : 'text-slate-300'}`}>
                {line.type === 'input' ? <span className="text-violet-400 mr-2">❯</span> : null}
                {line.text}
              </div>
            ))}
            
            <div className="flex items-center mt-2">
              <span className="text-violet-400 mr-2">❯</span>
              <input
                id="terminal-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                className="interactive flex-1 bg-transparent border-none outline-none text-cyan-400 caret-cyan-400"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="glass-panel p-6 rounded-xl border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4">Direct Transmission</h3>
            <form className="space-y-4" onSubmit={handleFormSubmit}>
              <div>
                <input type="text" placeholder="Name" className="interactive w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all" />
              </div>
              <div>
                <input type="email" placeholder="Email" className="interactive w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all" />
              </div>
              <div>
                <textarea placeholder="Message" rows={4} className="interactive w-full bg-slate-900/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all resize-none" />
              </div>
              <button className="interactive w-full py-3 bg-cyan-500 text-slate-950 font-bold rounded-lg hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2 group">
                Send Message
                <svg className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
          <div className="glass-panel p-6 rounded-xl border border-white/10 flex flex-col justify-center items-center text-center">
             <div className="w-16 h-16 rounded-full bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
             </div>
             <h3 className="text-xl font-bold text-white mb-4">Contact Info</h3>
             <div className="space-y-3 text-sm text-slate-400 mb-6 flex flex-col items-center">
               <p className="flex items-center gap-2"><span className="text-cyan-400">📞</span> +91 8200278209</p>
               <p className="flex items-center gap-2"><span className="text-cyan-400">✉️</span> kunj.ghevariya@gmail.com</p>
               <p className="flex items-center gap-2"><span className="text-cyan-400">🔗</span> <a href="https://linkedin.com/in/kunjghevariya" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">linkedin.com/in/kunjghevariya</a></p>
               <p className="flex items-center gap-2"><span className="text-cyan-400">🔗</span> <a href="https://github.com/Kunjghevariya" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">github.com/Kunjghevariya</a></p>
             </div>
             <a href="mailto:kunj.ghevariya@gmail.com" className="interactive px-6 py-2 rounded-full border border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 transition-colors">
               Initialize Connection
             </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
