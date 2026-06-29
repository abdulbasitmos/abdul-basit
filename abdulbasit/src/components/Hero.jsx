import { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import profileImg from './WhatsApp Image 2026-06-22 at 3.12.50 PM.jpeg';
import ScrollReveal from './ScrollReveal';
import Magnetic from './Magnetic';
import FloatingIcons from './FloatingIcons';

const ROLES = [
  'Full Stack / Frontend Developer',
  'React Architect',
  'Graphic Designer',
  'Creative Technical Leader'
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const containerRef = useRef(null);

  // Mouse tilt tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHoveredHero, setIsHoveredHero] = useState(false);

  const handleMouseMoveHero = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setMousePos({ x, y });
  };

  const tiltX = useSpring(0, { stiffness: 80, damping: 20 });
  const tiltY = useSpring(0, { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (isHoveredHero) {
      tiltX.set(mousePos.y * -20);
      tiltY.set(mousePos.x * 20);
    } else {
      tiltX.set(0);
      tiltY.set(0);
    }
  }, [mousePos, isHoveredHero, tiltX, tiltY]);

  // Springy text letter animations
  const purpleLetterVariants = {
    initial: { opacity: 0, y: 50, rotateX: -90 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.6,
        delay: 0.2 + i * 0.04
      }
    }),
    hover: {
      y: -15,
      scale: 1.25,
      rotate: [0, -10, 10, 0],
      color: "#d8b4fe",
      textShadow: "0 0 15px rgba(168,85,247,0.8), 0 0 30px rgba(168,85,247,0.4)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 8
      }
    }
  };

  const cyanLetterVariants = {
    initial: { opacity: 0, y: 50, rotateX: -90 },
    animate: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.6,
        delay: 0.5 + i * 0.04
      }
    }),
    hover: {
      y: -15,
      scale: 1.25,
      rotate: [0, 10, -10, 0],
      color: "#67e8f9",
      textShadow: "0 0 15px rgba(34,211,238,0.8), 0 0 30px rgba(34,211,238,0.4)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 8
      }
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const laptopY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    let timer;
    const currentRole = ROLES[roleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 70);
    }

    if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const handleScrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMoveHero}
      onMouseEnter={() => setIsHoveredHero(true)}
      onMouseLeave={() => {
        setIsHoveredHero(false);
        setMousePos({ x: 0, y: 0 });
      }}
      className="min-h-screen relative flex items-center justify-center pt-24 px-6 overflow-hidden bg-[#060814]"
    >
      {/* Floating Rotating Developer Icons in background */}
      <FloatingIcons />

      {/* Grid wrapper */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Intro text (Left Column) */}
        <motion.div style={{ y: textY }} className="lg:col-span-6 flex flex-col text-left">
          
          <ScrollReveal delay={100}>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {/* Tag badge with waving hand */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-yellow-500/20 bg-yellow-500/10 text-yellow-300 text-xs font-semibold tracking-wider animate-pulse">
                👋 Hello, I'm
              </div>
              
              {/* Founder Badge */}
              <a href="#about" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 text-xs font-semibold tracking-wider transition-colors cursor-pointer">
                🚀 Founder of Basmosh Tech
              </a>
              
              {/* Current Job Badge */}
              <a href="#experience" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 text-xs font-semibold tracking-wider transition-colors cursor-pointer">
                🏢 Lead Dev @ Trinity Pixel Hub
              </a>
            </div>
          </ScrollReveal>

          {/* Heading matching the reference design */}
          <ScrollReveal delay={200}>
            <h1 className="text-5xl sm:text-7xl font-black text-white tracking-tight leading-tight mb-2 select-none">
              {"MOSHOOD".split("").map((char, index) => (
                <motion.span
                  key={index}
                  custom={index}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                  variants={purpleLetterVariants}
                  className="inline-block cursor-pointer origin-bottom mr-0.5"
                >
                  {char}
                </motion.span>
              ))}
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                {"ABDUBASIT".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    custom={index}
                    initial="initial"
                    animate="animate"
                    whileHover="hover"
                    variants={cyanLetterVariants}
                    className="inline-block cursor-pointer origin-bottom mr-0.5"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>
          </ScrollReveal>

          {/* Typing Role Animation */}
          <ScrollReveal delay={300}>
            <div className="h-10 sm:h-12 flex items-center mb-6">
              <span className="text-lg sm:text-2xl font-semibold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent border-r-2 border-blue-400 pr-2 font-mono">
                {displayedText}|
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p className="text-slate-400 text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
              I build modern, responsive and high-performance web applications that deliver exceptional user experiences.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={500}>
            <div className="flex flex-wrap gap-4 items-center mb-8">
              <Magnetic>
                <button
                  onClick={() => {
                    const contact = document.getElementById('contact');
                    if (contact) contact.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 interactive cursor-pointer"
                >
                  Hire Me
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </Magnetic>
              
              <Magnetic>
                <button
                  onClick={() => {
                    const projects = document.getElementById('projects');
                    if (projects) projects.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex items-center gap-2 px-6 py-3.5 border border-white/10 hover:border-blue-500/35 bg-white/5 text-slate-200 hover:text-white font-bold rounded-lg transition-all duration-300 interactive cursor-pointer"
                >
                  View Projects
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Magnetic>
            </div>
          </ScrollReveal>

          {/* Social Icons row */}
          <ScrollReveal delay={600}>
            <div className="flex items-center gap-5 text-slate-400">
              <span className="text-xs font-mono tracking-widest uppercase">Follow Me</span>
              <div className="w-8 h-[1px] bg-white/15" />
              <div className="flex gap-4">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </motion.div>

        {/* CSS Mock 3D Laptop Workspace Scene (Right Column) */}
        <motion.div 
          style={{ 
            y: laptopY,
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: "preserve-3d"
          }} 
          className="lg:col-span-6 flex justify-center relative select-none"
        >
          <ScrollReveal delay={400} duration={1200}>
            {/* Ambient workspace glowing base */}
            <div className="relative w-[320px] h-[280px] sm:w-[460px] sm:h-[380px] flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
              
              {/* Radial workspace desk glow overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/10 via-indigo-900/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

              {/* The Glowing Cyber Desk Podium */}
              <div className="absolute bottom-4 w-[280px] sm:w-[380px] h-[16px] bg-gradient-to-r from-blue-950/80 to-slate-900/80 rounded-full border border-blue-500/20 shadow-[0_15px_30px_rgba(56,189,248,0.2)] transform rotateX(60deg) scaleY(0.5) flex items-center justify-center">
                <div className="absolute inset-0.5 rounded-full bg-blue-500/10 blur-[4px]" />
              </div>

              {/* CSS 3D Mock Laptop */}
              <div className="relative z-10 flex flex-col items-center transform scale-90 sm:scale-100" style={{ transformStyle: "preserve-3d" }}>
                {/* Screen frame wrapper */}
                <div 
                  className="w-[260px] h-[170px] sm:w-[320px] sm:h-[210px] bg-slate-900 border-4 border-slate-800 rounded-t-2xl shadow-[0_0_30px_rgba(56,189,248,0.15)] flex flex-col overflow-hidden relative"
                  style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
                >
                  
                  {/* Glowing Screen Content */}
                  <div className="flex-1 bg-[#030712] p-4 text-left font-mono text-[9px] sm:text-[11px] leading-relaxed text-blue-300 overflow-hidden relative">
                    <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />
                    <div className="text-indigo-400">const developer = &#123;</div>
                    <div className="pl-3">name: <span className="text-cyan-300">'Moshood'</span>,</div>
                    <div className="pl-3">skills: [</div>
                    <div className="pl-6 text-emerald-400">'React', 'Next.js',</div>
                    <div className="pl-6 text-emerald-400">'Tailwind', 'Node'</div>
                    <div className="pl-3">],</div>
                    <div className="pl-3 text-pink-400">passion: <span className="text-yellow-400">'Coding'</span></div>
                    <div className="text-indigo-400">&#125;;</div>
                    
                    {/* Simulated terminal cursor */}
                    <div className="w-2 h-4 bg-cyan-400 animate-pulse inline-block ml-1" />
                  </div>

                  {/* Web camera placeholder */}
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-slate-950 rounded-full border border-slate-800" />
                </div>

                {/* Laptop hinge connector */}
                <div className="w-[80px] h-[6px] bg-slate-800" style={{ transform: "translateZ(10px)" }} />

                {/* Keyboard bottom base */}
                <div 
                  className="w-[280px] h-[12px] sm:w-[340px] sm:h-[14px] bg-gradient-to-b from-slate-800 to-slate-950 border-t border-slate-700 rounded-b-xl shadow-2xl relative"
                  style={{ transform: "translateZ(15px)", transformStyle: "preserve-3d" }}
                >
                  {/* Trackpad marker */}
                  <div className="absolute top-0.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-slate-900 border border-slate-800 rounded-b-md" />
                  {/* Power status led glow */}
                  <div className="absolute top-0.5 right-6 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_4px_rgba(56,189,248,0.8)]" />
                </div>
              </div>

              {/* Glowing mug with steam placeholder */}
              <div 
                className="absolute right-4 bottom-10 w-8 h-10 bg-slate-900 rounded-lg border border-indigo-500/20 shadow-md flex items-center justify-center text-indigo-400"
                style={{ transform: "translateZ(45px)" }}
              >
                <span className="text-[10px] font-mono opacity-50">&#123;...&#125;</span>
              </div>

              {/* CSS 3D Mock Mobile Phone Simulator */}
              <div 
                className="absolute left-6 bottom-8 w-[80px] h-[145px] sm:w-[95px] sm:h-[170px] bg-slate-900 border-[3px] border-slate-800 rounded-[20px] shadow-[0_15px_35px_rgba(0,0,0,0.6),_0_0_20px_rgba(168,85,247,0.3)] flex flex-col overflow-hidden select-none z-20"
                style={{ 
                  transform: "translateZ(75px) rotateY(18deg) rotateX(-5deg) rotateZ(-3deg)", 
                  transformStyle: "preserve-3d" 
                }}
              >
                {/* Dynamic Island Notch */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-8 h-2 bg-slate-950 rounded-full z-30" />
                
                {/* Screen Content */}
                <div className="flex-1 bg-[#050714] p-1.5 sm:p-2 flex flex-col justify-between font-sans relative">
                  {/* Glowing overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />
                  
                  {/* Miniature App Layout */}
                  <div className="space-y-1.5 pt-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <div className="w-3.5 h-3.5 rounded-full bg-blue-500 flex items-center justify-center text-[5px] font-bold text-white leading-none">B</div>
                        <div className="w-8 h-1 bg-slate-700 rounded-full" />
                      </div>
                      <img 
                        src={profileImg} 
                        alt="User Profile Avatar" 
                        className="w-4 h-4 rounded-full object-cover border border-purple-500/40" 
                      />
                    </div>
                  
                    {/* Mini Hero Mock */}
                    <div className="p-1 rounded bg-slate-950/80 border border-white/5 text-[5px] sm:text-[6px] text-slate-300 scale-95 origin-left">
                      <div className="font-bold text-white mb-0.5 leading-none">Bashcare</div>
                      <div className="text-[4px] leading-tight text-slate-400 mb-1">Medical Platform</div>
                      <div className="w-full h-3 bg-purple-950/40 rounded flex items-center justify-center overflow-hidden">
                        <div className="w-6 h-0.5 bg-cyan-400 rounded-full animate-pulse" />
                      </div>
                    </div>

                    {/* Stats mini bar */}
                    <div className="grid grid-cols-2 gap-1">
                      <div className="p-0.5 rounded bg-slate-950/50 text-[4px] text-center text-cyan-400 font-mono leading-none">
                        Active
                      </div>
                      <div className="p-0.5 rounded bg-slate-950/50 text-[4px] text-center text-emerald-400 font-mono leading-none">
                        99%
                      </div>
                    </div>
                  </div>

                  {/* Phone Home indicator line */}
                  <div className="w-8 h-0.5 bg-slate-600 rounded-full self-center mb-0.5 z-20" />
                </div>
              </div>

            </div>
          </ScrollReveal>
        </motion.div>
      </div>

      {/* Downward scroll indicator mouse icon centered at bottom */}
      <button
        onClick={handleScrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-slate-500 hover:text-white transition-colors duration-300 group z-10 interactive cursor-pointer"
      >
        <div className="w-5 h-8 rounded-full border-2 border-slate-500 flex justify-center p-1.5 mb-2 group-hover:border-blue-400">
          <div className="w-1 h-2 bg-blue-400 rounded-full animate-bounce" />
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest opacity-60 group-hover:opacity-100 transition-opacity">
          Scroll Down
        </span>
      </button>
    </section>
  );
}
