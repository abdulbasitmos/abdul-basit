import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Database, Globe, Laptop, Layers, Settings, Terminal, Compass, Cloud, Layout, Smartphone } from 'lucide-react';

function ReactIcon(props) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={props.className} fill="none" stroke="currentColor">
      <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
      <g strokeWidth="1">
        <ellipse rx="11" ry="4.2"/>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
      </g>
    </svg>
  );
}

function JSIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} fill="currentColor">
      <path d="M16.5 17.5c0 1.5-1.5 2.5-3.5 2.5s-3.5-1-3.5-2.5h2.5c0 .5.5 1 1 1s1-.5 1-1-.5-1-2.5-1.5c-2.5-.5-4-1.5-4-3.5 0-1.5 1.5-2.5 3.5-2.5s3.5 1 3.5 2.5h-2.5c0-.5-.5-1-1-1s-1 .5-1 1 .5 1 2.5 1.5c2.5.5 4 1.5 4 3.5zm-8 0c0 1.5-1.5 2.5-3.5 2.5S1.5 19 1.5 17.5h2.5c0 .5.5 1 1 1s1-.5 1-1V9h2.5v7.5c0 .5.5 1 1 1s1-.5 1-1z"/>
    </svg>
  );
}

const ALL_ICONS = [
  ReactIcon, JSIcon, Code, Cpu, Database, Globe, Laptop, Layers, 
  Settings, Terminal, Compass, Cloud, Layout, Smartphone
];

const COLORS = [
  'text-blue-400 border-blue-500/20 shadow-blue-500/10',
  'text-purple-400 border-purple-500/20 shadow-purple-500/10',
  'text-cyan-400 border-cyan-500/20 shadow-cyan-500/10',
  'text-rose-400 border-rose-500/20 shadow-rose-500/10',
  'text-amber-400 border-amber-500/20 shadow-amber-500/10',
  'text-emerald-400 border-emerald-500/20 shadow-emerald-500/10'
];

export default function FloatingIcons() {
  const [icons, setIcons] = useState([]);

  useEffect(() => {
    // Generate random icons specifically for client-side rendering to avoid hydration mismatch
    const generatedIcons = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      Icon: ALL_ICONS[Math.floor(Math.random() * ALL_ICONS.length)],
      colorClass: COLORS[Math.floor(Math.random() * COLORS.length)],
      initialX: Math.random() * 100,
      initialY: Math.random() * 100,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 5,
      scale: 0.6 + Math.random() * 0.8,
    }));
    setIcons(generatedIcons);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((item) => {
        const { Icon } = item;
        return (
          <motion.div
            key={item.id}
            initial={{ 
              x: `${item.initialX}vw`, 
              y: `${item.initialY}vh`,
              opacity: 0,
              rotate: 0,
              scale: item.scale
            }}
            animate={{
              x: [
                `${item.initialX}vw`, 
                `${item.initialX + (Math.random() * 20 - 10)}vw`,
                `${item.initialX - (Math.random() * 20 - 10)}vw`,
                `${item.initialX}vw`
              ],
              y: [
                `${item.initialY}vh`, 
                `${item.initialY - (Math.random() * 20 + 10)}vh`,
                `${item.initialY + (Math.random() * 20 + 10)}vh`,
                `${item.initialY}vh`
              ],
              opacity: [0.1, 0.4, 0.2, 0.1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute p-4 rounded-full border bg-slate-900/40 backdrop-blur-md shadow-lg flex items-center justify-center ${item.colorClass}`}
          >
            <Icon className="w-8 h-8" />
          </motion.div>
        );
      })}
    </div>
  );
}
