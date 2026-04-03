/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import BootSequence from './components/BootSequence';
import Cursor from './components/Cursor';
import SystemBar from './components/SystemBar';
import Navbar from './components/Navbar';
import SoundManager from './components/SoundManager';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Skills from './components/sections/Skills';
import Toolbox from './components/sections/Toolbox';
import Projects from './components/sections/Projects';
import Lab from './components/sections/Lab';
import Contact from './components/sections/Contact';

const Chatbot = lazy(() => import('./components/Chatbot'));

export default function App() {
  const [bootComplete, setBootComplete] = useState(false);
  const handleBootComplete = useCallback(() => {
    setBootComplete(true);
  }, []);

  useEffect(() => {
    if (!bootComplete) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [bootComplete]);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-cyan-400/30 selection:text-cyan-100 overflow-x-hidden">
      {!bootComplete && <BootSequence onComplete={handleBootComplete} />}
      
      {bootComplete && (
        <>
          <SoundManager />
          <Cursor />
          <SystemBar />
          <Navbar  />
          <Suspense fallback={null}>
            <Chatbot />
          </Suspense>
          
          <main className="relative">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Skills />
            <Toolbox />
            <Lab />
            <Contact />
          </main>
        </>
      )}
    </div>
  );
}
