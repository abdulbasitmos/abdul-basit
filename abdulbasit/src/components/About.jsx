import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, animate, useInView } from 'framer-motion';
import { CheckCircle2, Download } from 'lucide-react';
import profileImg from './WhatsApp Image 2026-06-22 at 3.12.50 PM.jpeg';

export default function About() {
  const containerRef = useRef(null);
  const countRef = useRef(null);
  const isInView = useInView(countRef, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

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
            <h3 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2">ABOUT ME</h3>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Get to know <span className="text-purple-500">me</span>
            </h2>
            <div className="text-slate-400 text-base sm:text-lg leading-relaxed mb-6 space-y-4">
              <p>
                I am <strong className="text-white">Mr. Moshood Abdubasit</strong>, a passionate Frontend Software Developer dedicated to building modern, interactive, and user-friendly web applications. I specialize in creating beautiful digital experiences using <strong className="text-white">React</strong>, <strong className="text-white">Tailwind CSS</strong>, and modern JavaScript technologies. I enjoy transforming ideas into responsive, high-performance websites with clean code, smooth animations, and excellent user experiences.
              </p>
              <p>
                My journey as a developer is driven by curiosity and continuous learning. I believe technology has the power to solve real-world problems, and I strive to build applications that are not only visually appealing but also practical, scalable, and impactful.
              </p>
            </div>

            {/* User's Motto */}
            <div className="relative pl-6 py-4 mt-8 border-l-4 border-purple-500 bg-gradient-to-r from-purple-500/10 to-transparent rounded-r-lg">
              <p className="text-lg sm:text-xl font-medium italic text-white/90 leading-relaxed">
                "Code with purpose. Design with creativity. Build for people. Never stop learning."
              </p>
            </div>
          </div>

          <ul className="space-y-4">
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
                className="flex items-center gap-3 text-slate-300"
              >
                <CheckCircle2 className="w-5 h-5 text-purple-500 flex-shrink-0" />
                <span className="font-medium">{item}</span>
              </motion.li>
            ))}
          </ul>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium transition-all group"
          >
            Download CV
            <Download className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </motion.a>
        </motion.div>

        <motion.div 
          style={{ y }}
          className="relative hidden lg:block h-[500px] w-full rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-blue-900/20 to-purple-900/20"
        >
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-64 h-80 rounded-2xl bg-slate-800/50 border border-white/10 overflow-hidden relative shadow-2xl">
               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90 z-10"></div>
               {/* Profile Image */}
               <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
             </div>
             
             <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute bottom-16 left-12 bg-slate-900/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20"
             >
                <div ref={countRef} className="text-4xl font-bold text-white">{count}+</div>
                <div className="text-xs text-slate-400 font-medium tracking-wide uppercase">Years<br/>Experience</div>
             </motion.div>
          </div>

          {/* Decorative glowing blobs */}
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-purple-500/30 rounded-full blur-3xl"></div>
        </motion.div>
      </div>
    </section>
  );
}
