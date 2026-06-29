import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, useScroll } from 'framer-motion';

// Components
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Services from './components/Services';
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
        <div className="relative min-h-screen bg-slate-950 text-white selection:bg-purple-500/35 selection:text-white">
          {/* Custom Follower Cursor */}
          <CustomCursor />

          {/* Scroll Progress Bar */}
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 origin-left z-[100] shadow-[0_0_15px_rgba(168,85,247,0.5)]"
          />

          {/* Interactive Background Canvas */}
          <BackgroundEffect />

          {/* Navigation Bar */}
          <Navbar />

          {/* Core Sections Wrapper */}
          <main className="relative z-10">
            {/* Landing Hero Screen */}
            <Hero />

            {/* About & Stats Section */}
            <About />

            {/* Skills Progress Cards */}
            <Skills />

            {/* Searchable filterable Projects Show */}
            <Projects />

            {/* Career Timeline */}
            <Experience />

            {/* Services Offered */}
            <Services />

            {/* Recommendations Carousel */}
            <Testimonials />

            {/* Floating Form Contact Box */}
            <Contact />
          </main>

          {/* Footer details */}
          <footer className="py-12 border-t border-white/5 bg-slate-950 text-slate-500 text-xs font-mono text-center relative z-10">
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
