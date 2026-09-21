import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, animate, useInView } from 'framer-motion';
import { CheckCircle2, Download } from 'lucide-react';
import profileImg from './WhatsApp Image 2026-06-22 at 3.12.50 PM.jpeg';

export default function About({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const countRef = useRef(null);
  const isInView = useInView(countRef, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);
  const isLight = theme === 'light';

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, 2, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (value) => setCount(Math.round(value))
      });
      return controls.stop;
    }
  }, [isInView]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="about" ref={containerRef} className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div>
            <h3 className={`text-xs font-mono font-semibold tracking-widest uppercase mb-2 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>// ABOUT ME</h3>
            <h2 className={`text-4xl sm:text-5xl font-bold mb-6 font-outfit ${isLight ? 'text-slate-900' : 'text-white'}`}>
              Get to know <span className={isLight ? 'text-emerald-700' : 'text-emerald-400'}>me</span>
            </h2>
            <div className={`text-base sm:text-lg leading-relaxed mb-6 space-y-4 font-sans ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
              <p>
                I'm <strong className={isLight ? 'text-slate-950' : 'text-white'}>Moshood Abdulbasit Olarewaju</strong>, a Full-Stack Developer and founder of <strong className={isLight ? 'text-slate-950' : 'text-white'}>Basmosh Tech</strong>. I build modern, responsive, and scalable web applications that solve real-world problems.
              </p>
              <p>
                My journey started with frontend development, working with <strong className={isLight ? 'text-slate-950' : 'text-white'}>React, JavaScript, HTML, CSS, and Tailwind CSS</strong>, and grew into full-stack engineering with <strong className={isLight ? 'text-slate-950' : 'text-white'}>Node.js, Express, MongoDB, REST APIs, and real-time technologies</strong>.
              </p>
              <p>
                I enjoy turning ideas into complete digital products — from intuitive user interfaces to powerful backend systems. I'm also exploring <strong className={isLight ? 'text-slate-950' : 'text-white'}>AI integration, Progressive Web Apps, real-time applications, and scalable software architecture</strong>.
              </p>
              <p>
                Some of my key projects include <strong className={isLight ? 'text-slate-950' : 'text-white'}>AetherChat</strong>, a real-time communication platform, and <strong className={isLight ? 'text-slate-950' : 'text-white'}>Bashcare Hub</strong>, a healthcare management platform.
              </p>
              <p>
                I'm continuously learning, building, and improving — with the goal of creating software that is <strong className={isLight ? 'text-slate-950' : 'text-white'}>useful, reliable, secure, and enjoyable to use</strong>.
              </p>
            </div>

            {/* User's Motto */}
            <div className={`relative pl-6 py-4 mt-8 border-l-2 rounded-r-xl ${isLight ? 'border-emerald-600 bg-emerald-100/60' : 'border-emerald-400 bg-emerald-500/5'}`}>
              <p className={`text-base sm:text-lg font-medium italic leading-relaxed font-mono ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>
                "Code with purpose. Design with creativity. Build for people. Never stop learning."
              </p>
            </div>
          </div>

          <ul className="space-y-3 font-sans">
            {[
              "Clean, Modern & Responsive Design",
              "High Performance & SEO Friendly",
              "Problem Solver & Quick Learner",
              "Team Player & Good Communicator"
            ].map((item, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className={`flex items-center gap-3 ${isLight ? 'text-slate-700' : 'text-slate-300'}`}
              >
                <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`} />
                <span className="font-medium text-sm sm:text-base">{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="/Abdulbasit_Olarewaju_CV.pdf"
            download="Abdulbasit_Olarewaju_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border font-mono text-sm font-semibold transition-all group shadow-sm ${
              isLight ? 'border-emerald-600/30 bg-emerald-100 hover:bg-emerald-200 text-emerald-900' : 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
            }`}
          >
            Download CV
            <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </motion.a>
        </motion.div>

        <motion.div 
          style={{ y }}
          className={`relative hidden lg:block h-[480px] w-full rounded-3xl overflow-hidden border ${
            isLight ? 'border-emerald-500/20 bg-white/60 shadow-lg' : 'border-emerald-500/20 bg-gradient-to-br from-emerald-950/20 to-slate-900/40'
          }`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
             <div className={`w-64 h-80 rounded-2xl border overflow-hidden relative shadow-2xl group ${
               isLight ? 'bg-slate-100 border-emerald-500/30' : 'bg-slate-900 border-emerald-500/30'
             }`}>
               <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/10 to-slate-950/70 z-10"></div>
               {/* Profile Image */}
               <img src={profileImg} alt="Profile" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
             </div>
             
             <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className={`absolute bottom-12 left-12 backdrop-blur-md border p-4 rounded-2xl shadow-2xl flex items-center gap-4 z-20 ${
                  isLight ? 'bg-white/95 border-emerald-500/30' : 'bg-[#080c0e]/90 border-emerald-500/30'
                }`}
             >
                <div ref={countRef} className={`text-4xl font-bold font-mono ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>{count}+</div>
                <div className={`text-xs font-mono font-medium tracking-wide uppercase ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>Years<br/>Experience</div>
             </motion.div>
          </div>

          {/* Decorative glowing blobs */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-emerald-500/15 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-teal-500/15 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
