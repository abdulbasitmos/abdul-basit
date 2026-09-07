import { useRef } from 'react';
import { motion } from 'framer-motion';

const SKILLS = [
  { name: 'React', level: 95 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'JavaScript', level: 90 },
  { name: 'Firebase', level: 85 },
  { name: 'Node.js', level: 75 },
  { name: 'MongoDB', level: 70 },
  { name: 'Graphic Design', level: 80 },
];

export default function Skills({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const isLight = theme === 'light';

  return (
    <section id="skills" ref={containerRef} className="py-24 relative z-10 px-6 sm:px-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left: Skills Progress Bars */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h3 className={`text-xs font-mono font-semibold tracking-widest uppercase mb-2 ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
            // MY SKILLS
          </h3>
          <h2 className={`text-4xl sm:text-5xl font-bold mb-10 font-outfit ${isLight ? 'text-slate-900' : 'text-white'}`}>
            What I'm <span className={isLight ? 'text-emerald-600' : 'text-emerald-400'}>good at</span>
          </h2>

          <div className="space-y-6 font-sans">
            {SKILLS.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <span className={`font-medium ${isLight ? 'text-slate-800' : 'text-slate-200'}`}>{skill.name}</span>
                  </div>
                  <span className={`text-xs font-mono font-bold ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>{skill.level}%</span>
                </div>
                <div className={`h-2 w-full rounded-full overflow-hidden border ${isLight ? 'bg-slate-200 border-slate-300' : 'bg-slate-900 border-white/5'}`}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 relative overflow-hidden shadow-[0_0_12px_rgba(16,185,129,0.4)]"
                  >
                    <div className="absolute top-0 left-0 bottom-0 w-full bg-white/20 animate-[pulse_2s_ease-in-out_infinite]" />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Orbital Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[400px] sm:h-[500px] flex items-center justify-center"
        >
          {/* Central Hub */}
          <div className={`w-32 h-32 rounded-full border flex flex-col items-center justify-center z-10 shadow-[0_0_40px_rgba(16,185,129,0.25)] ${isLight ? 'border-emerald-500/50 bg-white' : 'border-emerald-500/40 bg-[#080c0e]/90 backdrop-blur-md'}`}>
            <span className={`text-3xl font-mono mb-1 ${isLight ? 'text-emerald-600' : 'text-emerald-400'}`}>{`</>`}</span>
            <span className={`text-[10px] font-mono font-bold tracking-widest text-center leading-tight ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
              CODING<br />IS MY<br />PASSION
            </span>
          </div>

          {/* Orbit 1 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className={`absolute w-[240px] h-[240px] rounded-full border border-dashed ${isLight ? 'border-emerald-500/30' : 'border-emerald-500/20'}`}
          >
            <div className="absolute top-[-15px] left-1/2 -translate-x-1/2 w-8 h-8 bg-[#F7DF1E] rounded-md shadow-[0_0_15px_rgba(247,223,30,0.5)] flex items-center justify-center font-bold text-black text-xs font-mono">JS</div>
            <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-8 h-8 bg-[#339933] rounded-md shadow-[0_0_15px_rgba(51,153,51,0.5)] flex items-center justify-center font-bold text-white text-xs font-mono">NO</div>
          </motion.div>

          {/* Orbit 2 */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className={`absolute w-[360px] h-[360px] rounded-full border border-dotted ${isLight ? 'border-teal-500/30' : 'border-teal-500/20'}`}
          >
            <div className="absolute top-1/2 left-[-15px] -translate-y-1/2 w-8 h-8 bg-[#61DAFB] rounded-full shadow-[0_0_15px_rgba(97,218,251,0.5)] flex items-center justify-center font-mono">&#x2B22;</div>
            <div className="absolute top-1/2 right-[-15px] -translate-y-1/2 w-8 h-8 bg-[#FFCA28] rounded-md shadow-[0_0_15px_rgba(255,202,40,0.5)] flex items-center justify-center">&#x1F525;</div>
            <div className="absolute bottom-1/4 left-1/4 w-8 h-8 bg-[#38B2AC] rounded-full shadow-[0_0_15px_rgba(56,178,172,0.5)] flex items-center justify-center">&#x2248;</div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
