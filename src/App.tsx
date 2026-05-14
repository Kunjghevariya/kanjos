/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import ErrorBoundary from './components/ErrorBoundary';
import SkipToContent from './components/SkipToContent';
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
import Blog from './components/sections/Blog';
import Contact from './components/sections/Contact';
import { setSmoothScrollController } from './lib/utils';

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
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    setSmoothScrollController(lenis);

    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      setSmoothScrollController(null);
      lenis.destroy();
    };
  }, [bootComplete]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen overflow-x-hidden bg-slate-950 font-sans text-slate-200 selection:bg-cyan-400/30 selection:text-cyan-100">
        <SkipToContent />
        {!bootComplete && <BootSequence onComplete={handleBootComplete} />}

        {bootComplete && (
          <>
            <SoundManager />
            <Cursor />
            <SystemBar />
            <Navbar />
            <ErrorBoundary
              fallback={
                <div className="flex min-h-[400px] items-center justify-center">
                  <p className="text-slate-400">Failed to load AI assistant</p>
                </div>
              }
            >
              <Suspense fallback={null}>
                <Chatbot />
              </Suspense>
            </ErrorBoundary>

            <main id="main-content" className="relative">
              <Hero />
              <About />
              <Projects />
              <Experience />
              <Skills />
              <Toolbox />
              <Lab />
              <Blog />
              <Contact />
            </main>
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}
