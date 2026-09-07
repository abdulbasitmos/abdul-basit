import { useEffect, useState } from 'react';
import logoImg from './WhatsApp Image 2026-06-28 at 9.19.56 PM.jpeg';

const LOADING_TEXTS = [
  'Initializing portfolio...',
  'Compiling modules...',
  'Configuring design system...',
  'Activating smooth scrolling...',
  'Ready to explore.'
];

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [shouldFadeOut, setShouldFadeOut] = useState(false);

  useEffect(() => {
    const loadingDuration = 4800; // 4.8 seconds to fill progress bar
    const intervalTime = 48; // update every 48ms
    const totalSteps = loadingDuration / intervalTime;
    let currentStep = 0;

    // Progress counter animation
    const progressInterval = setInterval(() => {
      currentStep++;
      const nextProgress = Math.min(100, Math.floor((currentStep / totalSteps) * 100));
      setProgress(nextProgress);

      if (currentStep >= totalSteps) {
        clearInterval(progressInterval);
        setTimeout(() => {
          setShouldFadeOut(true);
          setTimeout(onFinish, 1000); // 1 second fade-out transition, total loading = 6 seconds
        }, 200);
      }
    }, intervalTime);

    // Staggered text updates across the 4.8 seconds
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < LOADING_TEXTS.length - 1 ? prev + 1 : prev));
    }, 1200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 bg-[#06090b] flex flex-col items-center justify-center z-50 transition-all duration-700 cubic-bezier(0.85, 0, 0.15, 1) ${
        shouldFadeOut ? 'translate-y-[-100%] opacity-0' : 'translate-y-0'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/20 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-xs text-center px-4">
        {/* Logo and Tagline */}
        <div className="flex flex-col items-center mb-8">
          {/* Triple-layered glow rings + spinning border */}
          <div className="relative mb-5">
            {/* Outermost ambient glow */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/25 blur-2xl scale-125 animate-pulse" />
            {/* Spinning gradient ring */}
            <div className="absolute inset-[-4px] rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-600 animate-spin" style={{ animationDuration: '3s' }} />
            {/* Inner glow ring */}
            <div className="absolute inset-[-2px] rounded-full bg-[#06090b]" />
            {/* Logo container */}
            <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.6)] bg-[#080c0e] flex items-center justify-center">
              <img src={logoImg} alt="Abdul Basit Logo" className="w-full h-full object-cover" />
            </div>
          </div>
          {/* Name */}
          <span className="text-xl font-mono font-extrabold tracking-wide bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent mb-1">
            Abdul Basit
          </span>
          <span className="text-[10px] font-mono tracking-[0.25em] text-emerald-500/70 uppercase font-semibold">
            Founder of Basmosh
          </span>
        </div>

        {/* Glowing visual indicator */}
        <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-emerald-500/30 animate-ping" />
          <div className="absolute inset-2 rounded-full border-2 border-t-emerald-400 border-r-transparent border-b-emerald-400 border-l-transparent animate-spin" />
          <span className="text-xl font-mono font-bold text-white drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]">
            {progress}%
          </span>
        </div>

        {/* Morphing load status */}
        <h3 className="text-sm font-mono text-emerald-400 min-h-[20px] transition-all duration-300 animate-pulse tracking-widest uppercase">
          {LOADING_TEXTS[textIndex]}
        </h3>

        {/* Modern thin line progress tracker */}
        <div className="w-48 h-[2px] bg-slate-900 rounded-full mt-6 overflow-hidden border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 ease-out shadow-[0_0_10px_rgba(16,185,129,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
