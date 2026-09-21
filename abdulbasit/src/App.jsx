
import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, useScroll } from 'framer-motion';

// Components
import LoadingScreen from './components/LoadingScreen';
import LayeredDeveloperBackground from './components/LayeredDeveloperBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';

import Projects from './components/Projects';
import Experience from './components/Experience';
import Services 
from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  // Initialize Lenis smooth scroll
  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <>
      {isLoading ? (
        <LoadingScreen onFinish={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen bg-[#f4f7f6] text-slate-900 selection:bg-emerald-500/25 selection:text-slate-900">
          {/* Scroll Progress Bar */}
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 origin-left z-[100] shadow-[0_0_12px_rgba(16,185,129,0.7)]"
          />

          {/* Unified Layered Developer Light-Green Background */}
          <LayeredDeveloperBackground theme="light" />

          {/* Navigation Bar */}
          <Navbar theme="light" />

          {/* Core Sections Wrapper */}
          <main className="relative z-10">
            {/* Landing Hero Screen */}
            <Hero theme="light" />

            {/* About & Stats Section */}
            <About theme="light" />

            {/* Skills Progress Cards */}
            <Skills theme="light" />

            {/* Searchable filterable Projects Show */}
            <Projects theme="light" />

            {/* Career Timeline (Professional Path) */}
            <Experience theme="light" />

            {/* Services Offered */}
            <Services theme="light" />

            {/* Recommendations Carousel */}
            <Testimonials theme="light" />

            {/* Floating Form Contact Box */}
            <Contact theme="light" />
          </main>

          {/* Footer details */}
          <footer className="py-12 border-t border-emerald-500/10 bg-white/70 text-slate-600 text-xs font-mono text-center relative z-10">
            <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span>&copy; {new Date().getFullYear()} Abdulbasit. All Rights Reserved.</span>
              <span className="flex items-center gap-1">
                Handcrafted with React, Tailwind CSS & Lenis
              </span>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;
