import { useEffect, useRef } from 'react';

export default function LayeredDeveloperBackground({ theme = 'dark' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particles layer
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));
    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.radius = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.4 + 0.1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = theme === 'dark' ? `rgba(16, 185, 129, ${this.alpha})` : `rgba(5, 150, 105, ${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#10b981';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update();
        p.draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  const isLight = theme === 'light';

  return (
    <div className={`fixed inset-0 pointer-events-none -z-10 overflow-hidden transition-colors duration-500 ${isLight ? 'bg-[#f4f7f6]' : 'bg-[#06090b]'}`}>
      
      {/* LAYER 1: Blueprint Grid Lines Pattern */}
      <div 
        className={`absolute inset-0 transition-opacity duration-500 ${isLight ? 'opacity-[0.25]' : 'opacity-[0.35]'}`} 
        style={{
          backgroundImage: isLight ? `
            linear-gradient(to right, rgba(5, 150, 105, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(5, 150, 105, 0.12) 1px, transparent 1px)
          ` : `
            linear-gradient(to right, rgba(16, 185, 129, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 185, 129, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* LAYER 2: Subtle Ambient Lighting Orbs */}
      <div 
        className={`absolute -top-[10%] left-[15%] w-[850px] h-[650px] rounded-full blur-[160px] animate-pulse pointer-events-none ${isLight ? 'bg-emerald-300/30' : 'bg-emerald-500/20'}`} 
        style={{ animationDuration: '8s' }}
      />
      
      <div 
        className={`absolute top-[30%] right-[-10%] w-[750px] h-[750px] rounded-full blur-[180px] animate-pulse pointer-events-none ${isLight ? 'bg-teal-300/25' : 'bg-teal-500/15'}`}
        style={{ animationDuration: '11s' }}
      />

      <div 
        className={`absolute top-[60%] left-[-10%] w-[800px] h-[800px] rounded-full blur-[190px] animate-pulse pointer-events-none ${isLight ? 'bg-emerald-300/25' : 'bg-emerald-500/15'}`}
        style={{ animationDuration: '10s' }}
      />

      {/* LAYER 3: Subtle Floating Canvas Particles */}
      <canvas ref={canvasRef} className={`absolute inset-0 block ${isLight ? 'opacity-30' : 'opacity-50'}`} />

    </div>
  );
}
