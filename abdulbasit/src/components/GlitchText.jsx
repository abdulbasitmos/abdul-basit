import { useEffect, useRef, useState } from 'react';

export default function GlitchText({ children, className, trigger }) {
  const [glitched, setGlitched] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (trigger) {
      setGlitched(true);
      setTimeout(() => setGlitched(false), 200);
    }
  }, [trigger]);

  const glitchChars = '!<>-=-?°_~@#$%^&*()[]{}';

  const textString = typeof children === 'string' ? children : (typeof children === 'number' ? String(children) : '');

  return (
    <div
      ref={ref}
      className={`relative inline-block ${className} ${glitched ? 'animate-glitch' : ''}`}
      style={glitched ? {
        animation: 'glitchAnim 0.3s cubic-bezier(.25, .46, .45, .94) both infinite'
      } : {}}
    >
      {glitched && textString && (
        <div className="absolute inset-0 pointer-events-none" style={{
          textShadow: '0 0 10px rgba(16, 185, 129, 0.8), 0 0 20px rgba(20, 184, 166, 0.6)'
        }}>
          {textString.split('').map((_, index) => (
            <span
              key={index}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                color: Math.random() > 0.5 ? '#10b981' : '#14b8a6',
                opacity: Math.random() * 0.5 + 0.3,
                transform: `translate(${(Math.random() - 0.5) * 30}px, ${(Math.random() - 0.5) * 30}px) rotate(${(Math.random() - 0.5) * 180}deg)`
              }}
            >
              {glitchChars[Math.floor(Math.random() * glitchChars.length)]}
            </span>
          ))}
        </div>
      )}
      {children}
    </div>
  );
}

// Add CSS animations
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes glitchAnim {
      0% { transform: translate(0); }
      20% { transform: translate(-3px, 3px) rotate(-3deg); }
      40% { transform: translate(3px, -3px) rotate(3deg); }
      60% { transform: translate(-3px, 0) rotate(0); }
      80% { transform: translate(3px, 3px) rotate(-3deg); }
      100% { transform: translate(0); }
    }
    .animate-glitch {
      animation: glitchAnim 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
    }
  `;
  document.head.appendChild(style);
}
