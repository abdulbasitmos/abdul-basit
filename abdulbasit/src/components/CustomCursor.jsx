import { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const cursorRef = useRef(null);
  const canvasRef = useRef(null);
  const positionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    // Resize canvas to full screen
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class TrailParticle {
      constructor(x, y, colorType) {
        this.x = x;
        this.y = y;
        // Small random movement
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.size = Math.random() * 5 + 4;
        this.maxLife = 20 + Math.random() * 15;
        this.life = this.maxLife;
        this.colorType = colorType; // 0 = purple, 1 = cyan, 2 = blue
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        if (this.size > 0.15) {
          this.size -= 0.15;
        }
      }

      draw(context) {
        const alpha = this.life / this.maxLife;
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        let colorStr = `rgba(168, 85, 247, ${alpha})`; // purple
        let shadowColor = 'rgba(168, 85, 247, 0.6)';
        
        if (this.colorType === 1) {
          colorStr = `rgba(56, 189, 248, ${alpha})`; // cyan / light blue
          shadowColor = 'rgba(56, 189, 248, 0.6)';
        } else if (this.colorType === 2) {
          colorStr = `rgba(99, 102, 241, ${alpha})`; // indigo
          shadowColor = 'rgba(99, 102, 241, 0.6)';
        }

        context.fillStyle = colorStr;
        context.shadowBlur = 8;
        context.shadowColor = shadowColor;
        context.fill();
        context.shadowBlur = 0; // reset
      }
    }

    // Capture cursor moves and spawn particles
    let lastSpawnTime = 0;
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      setPosition({ x: clientX, y: clientY });
      positionRef.current = { x: clientX, y: clientY };

      // Spawn particles only when moving, throttle slightly for performance
      const now = performance.now();
      if (now - lastSpawnTime > 15) {
        const colorType = Math.floor(Math.random() * 3);
        particles.push(new TrailParticle(clientX, clientY, colorType));
        lastSpawnTime = now;
      }
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.classList.contains('interactive')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const handleMouseDown = () => {
      setClicked(true);
      // Spawn burst of particles on click
      for (let i = 0; i < 8; i++) {
        const colorType = Math.floor(Math.random() * 3);
        const p = new TrailParticle(positionRef.current.x, positionRef.current.y, colorType);
        p.vx = (Math.random() - 0.5) * 4;
        p.vy = (Math.random() - 0.5) * 4;
        p.size = Math.random() * 7 + 5;
        particles.push(p);
      }
    };
    
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Particle animation loop
    const animateParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.life <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw(ctx);
        }
      }
      
      animationFrameId = requestAnimationFrame(animateParticles);
    };
    animateParticles();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Sleek particle canvas trail */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-50 hidden md:block opacity-40"
      />

      {/* Outer ring cursor with subtle smooth transition */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 w-7 h-7 rounded-full border border-purple-400/80 pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out hidden md:block ${
          hovered ? 'scale-125 bg-purple-500/15 border-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.4)]' : 'scale-100'
        } ${clicked ? 'scale-90 border-purple-300 bg-purple-500/25' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      {/* Inner solid dot cursor */}
      <div
        className={`fixed top-0 left-0 w-1.5 h-1.5 bg-cyan-400 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 hidden md:block ${
          hovered ? 'scale-0' : 'scale-100'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
    </>
  );
}
