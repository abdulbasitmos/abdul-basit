import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SKILLS = [
  { name: 'React', level: 95, color: 'bg-blue-400' },
  { name: 'Tailwind CSS', level: 90, color: 'bg-cyan-400' },
  { name: 'JavaScript', level: 90, color: 'bg-yellow-400' },
  { name: 'Firebase', level: 85, color: 'bg-orange-400' },
  { name: 'Node.js', level: 75, color: 'bg-green-500' },
  { name: 'MongoDB', level: 70, color: 'bg-green-600' },
  { name: 'Graphic Design', level: 80, color: 'bg-purple-500' },
];

export default function Skills() {
  const containerRef = useRef(null);
  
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
          <h3 className="text-sm font-semibold tracking-wider text-blue-500 uppercase mb-2">MY SKILLS</h3>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-10">
            What I'm <span className="text-purple-500">good at</span>
          </h2>

          <div className="space-y-6">
            {SKILLS.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    {/* Placeholder Icon */}
                    <div className={`w-5 h-5 rounded-full ${skill.color} bg-opacity-20 flex items-center justify-center`}>
                       <div className={`w-2.5 h-2.5 rounded-full ${skill.color}`}></div>
                    </div>
                    <span className="text-slate-200 font-medium">{skill.name}</span>
                  </div>
                  <span className="text-slate-400 text-sm font-mono">{skill.level}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                    className={`h-full rounded-full ${skill.color} relative overflow-hidden`}
                  >
                    <div className="absolute top-0 left-0 bottom-0 w-full bg-white/20 animate-[pulse_2s_ease-in-out_infinite]"></div>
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
          <div className="w-32 h-32 rounded-full border border-purple-500/30 bg-purple-900/20 backdrop-blur-md flex flex-col items-center justify-center z-10 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
            <span className="text-purple-400 text-3xl font-mono mb-1">{`</>`}</span>
            <span className="text-xs text-white font-bold tracking-widest text-center leading-tight">CODING<br/>IS MY<br/>PASSION</span>
          </div>

          {/* Orbit 1 */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute w-[240px] h-[240px] rounded-full border border-blue-500/20 border-dashed"
          >
            {/* Satellite Icons */}
            <div className="absolute top-[-15px] left-1/2 -translate-x-1/2 w-8 h-8 bg-[#F7DF1E] rounded-md shadow-[0_0_15px_rgba(247,223,30,0.5)] flex items-center justify-center font-bold text-black text-xs">JS</div>
            <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-8 h-8 bg-[#339933] rounded-md shadow-[0_0_15px_rgba(51,153,51,0.5)] flex items-center justify-center font-bold text-white text-xs">NO</div>
          </motion.div>

          {/* Orbit 2 */}
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute w-[360px] h-[360px] rounded-full border border-purple-500/20 border-dotted"
          >
            {/* Satellite Icons */}
            <div className="absolute top-1/2 left-[-15px] -translate-y-1/2 w-8 h-8 bg-[#61DAFB] rounded-full shadow-[0_0_15px_rgba(97,218,251,0.5)] flex items-center justify-center">⚛</div>
            <div className="absolute top-1/2 right-[-15px] -translate-y-1/2 w-8 h-8 bg-[#FFCA28] rounded-md shadow-[0_0_15px_rgba(255,202,40,0.5)] flex items-center justify-center">🔥</div>
            <div className="absolute bottom-1/4 left-1/4 w-8 h-8 bg-[#38B2AC] rounded-full shadow-[0_0_15px_rgba(56,178,172,0.5)] flex items-center justify-center">≈</div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
