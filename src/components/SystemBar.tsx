import { useState, useEffect } from 'react';
import { Wifi, Battery, Cpu } from 'lucide-react';

export default function SystemBar() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    let intervalId = 0;

    const syncClock = () => {
      setTime(new Date());

      const timeoutId = window.setTimeout(() => {
        setTime(new Date());
        intervalId = window.setInterval(() => setTime(new Date()), 60_000);
      }, 60_000 - (Date.now() % 60_000));

      return timeoutId;
    };

    const timeoutId = syncClock();

    return () => {
      window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-slate-950/80 backdrop-blur-md border-b border-white/5 z-50 flex items-center justify-between px-4 text-xs font-mono text-slate-400">
      <div className="flex items-center gap-4">
        <span className="text-cyan-400 font-bold tracking-wider">KUNJ OS</span>
        <span className="hidden md:inline-block">v2.0.26</span>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-1">
          <Cpu size={12} />
          <span>SYS: 32%</span>
        </div>
        <div className="flex items-center gap-1">
          <Wifi size={12} />
          <span>100%</span>
        </div>
        <div className="flex items-center gap-1">
          <Battery size={12} />
          <span>98%</span>
        </div>
        <div className="text-slate-200">
          {time.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
