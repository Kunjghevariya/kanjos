import { type ReactNode, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Terminal,
  Mail,
  Phone,
  Linkedin,
  Github,
  Download,
  SendHorizontal,
} from 'lucide-react';
import { soundEngine } from '../../lib/sounds';
import {
  CONTACT_LINKS,
  RESUME_FILE_NAME,
  RESUME_URL,
} from '../../lib/siteContent';
import {
  buildMailtoLink,
  downloadFile,
  openExternalLink,
  scrollToSection,
} from '../../lib/utils';

type HistoryLine = {
  type: 'input' | 'output';
  text: string;
};

type FormState = {
  name: string;
  email: string;
  message: string;
};

const INITIAL_HISTORY: HistoryLine[] = [
  { type: 'output', text: 'KUNJ_OS COMMUNICATION PROTOCOL INITIATED.' },
  {
    type: 'output',
    text: 'Commands available: help, email, github, linkedin, resume, blog, projects, phone, clear',
  },
];

const QUICK_COMMANDS = ['help', 'resume', 'projects', 'blog', 'linkedin'] as const;

export default function Contact() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryLine[]>(INITIAL_HISTORY);
  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    message: '',
  });
  const [transmissionStatus, setTransmissionStatus] = useState(
    'Use the form or terminal commands to open a direct contact action.'
  );
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = terminalBodyRef.current;
    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  }, [history]);

  const pushHistory = (...entries: HistoryLine[]) => {
    setHistory((currentHistory) => [...currentHistory, ...entries]);
  };

  const handleCommand = (rawInput: string) => {
    const trimmedInput = rawInput.trim();
    if (!trimmedInput) {
      return;
    }

    soundEngine.playSubmit();
    const command = trimmedInput.toLowerCase();
    pushHistory({ type: 'input', text: trimmedInput });

    if (command === 'help') {
      pushHistory({
        type: 'output',
        text: 'Available commands: help, email, github, linkedin, resume, blog, projects, phone, clear',
      });
      return;
    }

    if (command === 'clear') {
      setHistory(INITIAL_HISTORY);
      return;
    }

    if (command === 'email') {
      pushHistory({
        type: 'output',
        text: `Opening secure channel to ${CONTACT_LINKS.email}`,
      });
      openExternalLink(CONTACT_LINKS.emailUrl, '_self');
      return;
    }

    if (command === 'github') {
      pushHistory({ type: 'output', text: 'Opening GitHub profile in a new tab.' });
      openExternalLink(CONTACT_LINKS.github);
      return;
    }

    if (command === 'linkedin') {
      pushHistory({ type: 'output', text: 'Opening LinkedIn profile in a new tab.' });
      openExternalLink(CONTACT_LINKS.linkedin);
      return;
    }

    if (command === 'resume') {
      pushHistory({ type: 'output', text: 'Starting direct resume download.' });
      downloadFile(RESUME_URL, RESUME_FILE_NAME);
      return;
    }

    if (command === 'blog' || command === 'projects') {
      pushHistory({
        type: 'output',
        text: `Navigating to the ${command} section.`,
      });
      scrollToSection(command);
      return;
    }

    if (command === 'phone') {
      pushHistory({
        type: 'output',
        text: `Opening phone dial action for ${CONTACT_LINKS.phoneDisplay}.`,
      });
      openExternalLink(CONTACT_LINKS.phoneUrl, '_self');
      return;
    }

    const draftLink = buildMailtoLink({
      to: CONTACT_LINKS.email,
      subject: 'Portfolio Inquiry from Website Visitor',
      body: `Message sent from KUNJ_OS terminal:\n\n${trimmedInput}`,
    });

    pushHistory({
      type: 'output',
      text: 'Drafting a direct email transmission with your message.',
    });
    openExternalLink(draftLink, '_self');
  };

  const handleTerminalSubmit = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && input.trim()) {
      handleCommand(input);
      setInput('');
    }
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    soundEngine.playSubmit();

    const subject = `Portfolio Inquiry from ${formState.name}`;
    const body = [
      `Name: ${formState.name}`,
      `Email: ${formState.email}`,
      '',
      formState.message,
    ].join('\n');

    const mailtoLink = buildMailtoLink({
      to: CONTACT_LINKS.email,
      subject,
      body,
    });

    setTransmissionStatus(
      `Opening your email client with a ready-to-send draft for ${CONTACT_LINKS.email}.`
    );
    openExternalLink(mailtoLink, '_self');
  };

  return (
    <section id="contact" className="relative z-10 flex min-h-screen flex-col justify-center py-24">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 flex items-center gap-4">
          <div className="h-[1px] w-12 bg-cyan-400" />
          <h2 className="font-mono text-sm tracking-widest text-cyan-400 uppercase">
            System.Comms
          </h2>
        </div>

        <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl"
          >
            <div className="flex items-center gap-4 border-b border-white/5 bg-slate-900 px-4 py-3">
              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500">
                <Terminal size={14} />
                <span>root@kunj-os:~ / direct-comms</span>
              </div>
            </div>

            <div className="border-b border-white/5 px-6 py-4">
              <div className="flex flex-wrap gap-2">
                {QUICK_COMMANDS.map((command) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => handleCommand(command)}
                    className="interactive rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] tracking-[0.24em] text-slate-300 uppercase transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    {command}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={terminalBodyRef}
              className="flex h-[380px] flex-col gap-2 overflow-y-auto p-6 font-mono text-sm"
              onClick={() => document.getElementById('terminal-input')?.focus()}
            >
              {history.map((line, index) => (
                <div
                  key={`${line.text}-${index}`}
                  className={line.type === 'input' ? 'text-cyan-400' : 'text-slate-300'}
                >
                  {line.type === 'input' ? <span className="mr-2 text-violet-400">❯</span> : null}
                  {line.text}
                </div>
              ))}

              <div className="mt-2 flex items-center">
                <span className="mr-2 text-violet-400">❯</span>
                <input
                  id="terminal-input"
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleTerminalSubmit}
                  className="interactive flex-1 border-none bg-transparent text-cyan-400 caret-cyan-400 outline-none"
                  autoComplete="off"
                  spellCheck="false"
                  placeholder='Type "help" or send a message draft'
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="glass-panel rounded-[1.75rem] border border-white/10 p-6 md:p-8"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-white">Direct Transmission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">
                Send a ready-to-edit email draft with your message, or use the quick actions for
                resume download and profile links.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleFormSubmit}>
              <div>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, name: event.target.value }))
                  }
                  placeholder="Name"
                  required
                  className="interactive w-full rounded-lg border border-white/10 bg-slate-900/50 px-4 py-3 text-white transition-all focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, email: event.target.value }))
                  }
                  placeholder="Email"
                  required
                  className="interactive w-full rounded-lg border border-white/10 bg-slate-900/50 px-4 py-3 text-white transition-all focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] focus:outline-none"
                />
              </div>
              <div>
                <textarea
                  value={formState.message}
                  onChange={(event) =>
                    setFormState((current) => ({ ...current, message: event.target.value }))
                  }
                  placeholder="Tell me what you want to build, improve, or collaborate on."
                  rows={5}
                  required
                  className="interactive w-full resize-none rounded-lg border border-white/10 bg-slate-900/50 px-4 py-3 text-white transition-all focus:border-cyan-400/50 focus:shadow-[0_0_15px_rgba(34,211,238,0.2)] focus:outline-none"
                />
              </div>
              <button className="interactive group flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-500 py-3 font-bold text-slate-950 transition-colors hover:bg-cyan-400">
                Send Message
                <SendHorizontal className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
              </button>
            </form>

            <div className="mt-4 rounded-2xl border border-cyan-400/15 bg-cyan-400/5 px-4 py-3 text-sm text-cyan-100/90">
              {transmissionStatus}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => downloadFile(RESUME_URL, RESUME_FILE_NAME)}
                className="interactive flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <Download size={16} />
                Download Resume
              </button>
              <a
                href={CONTACT_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="interactive flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <Linkedin size={16} />
                Open LinkedIn
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.16 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-4"
        >
          <ContactCard
            icon={<Phone size={18} />}
            label="Phone"
            value={CONTACT_LINKS.phoneDisplay}
            href={CONTACT_LINKS.phoneUrl}
          />
          <ContactCard
            icon={<Mail size={18} />}
            label="Email"
            value={CONTACT_LINKS.email}
            href={CONTACT_LINKS.emailUrl}
          />
          <ContactCard
            icon={<Linkedin size={18} />}
            label="LinkedIn"
            value="linkedin.com/in/kunjghevariya"
            href={CONTACT_LINKS.linkedin}
            external
          />
          <ContactCard
            icon={<Github size={18} />}
            label="GitHub"
            value="github.com/Kunjghevariya"
            href={CONTACT_LINKS.github}
            external
          />
        </motion.div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external = false,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="glass-panel rounded-2xl border border-white/10 p-5 transition-colors hover:border-cyan-400/30"
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400">
        {icon}
      </div>
      <div className="font-mono text-[11px] tracking-[0.24em] text-slate-500 uppercase">
        {label}
      </div>
      <div className="mt-2 text-sm leading-relaxed text-slate-200">{value}</div>
    </a>
  );
}
