import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const BOOT_MESSAGES = [
  'INITIALIZING KUNJ OS KERNEL...',
  'LOADING NEURAL INTERFACE...',
  'MOUNTING VIRTUAL DOM...',
  'ESTABLISHING WEBRTC CONNECTIONS...',
  'RENDERING 3D ENVIRONMENT...',
  'SYSTEM READY.',
];

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [messages, setMessages] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timers: number[] = [];

    BOOT_MESSAGES.forEach((message, index) => {
      const timer = window.setTimeout(
        () => {
          setMessages((prev) => [...prev, message]);
        },
        (index + 1) * 300
      );
      timers.push(timer);
    });

    const hideTimer = window.setTimeout(
      () => {
        setIsVisible(false);
        const completeTimer = window.setTimeout(() => {
          onComplete();
        }, 800);
        timers.push(completeTimer);
      },
      BOOT_MESSAGES.length * 300 + 500
    );

    timers.push(hideTimer);

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] flex flex-col items-start justify-center bg-slate-950 p-8 font-mono text-cyan-400 md:p-24"
        >
          <div className="w-full max-w-2xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-sm border-2 border-cyan-400">
                <span className="text-2xl font-bold">K</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-widest text-slate-200">
                  KUNJ OS v2.0.26
                </h1>
                <p className="text-xs text-slate-500">Copyright (c) 2026 Kunj Ghevariya</p>
              </div>
            </div>

            <div className="space-y-2 text-sm md:text-base">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-slate-500">{`[${(idx * 0.123).toFixed(3)}]`}</span>
                  <span>{msg}</span>
                  {idx === messages.length - 1 && (
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ repeat: Infinity, duration: 0.8 }}
                      className="ml-1 inline-block h-4 w-2 bg-cyan-400"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
