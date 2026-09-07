import { useEffect, useRef } from 'react';

export default function HolographicGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const grid = [];
    const nodeCount = Math.floor((width * height) / 10000);
    const connectionDistance = 180;
    const mouse = { x: null, y: null, radius: 300 };

    class HolographicNode {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.radius = Math.random() * 1.5 + 0.5;
        this.colorIndex = Math.floor(Math.random() * 4);
        this.baseColor = [
          'rgba(56, 189, 248, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(99, 102, 241, 0.8)',
          'rgba(16, 185, 129, 0.8)',
        ];
        this.glowIntensity = Math.random() * 0.5 + 0.5;
        this.pulseSpeed = Math.random() * 0.04 + 0.01;
        this.phase = Math.random() * Math.PI * 2;
      }

      update(mousePos) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        if (mousePos.x !== null && mousePos.y !== null) {
          const dx = mousePos.x - this.x;
          const dy = mousePos.y - this.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mousePos.radius) {
            const force = (mousePos.radius - dist) / mousePos.radius;
            const pullStrength = 0.08;
            this.vx += (dx / dist) * force * pullStrength;
            this.vy += (dy / dist) * force * pullStrength;

            const swirlStrength = 0.03;
            this.vx += (-dy / dist) * force * swirlStrength;
            this.vy += (dx / dist) * force * swirlStrength;

            const speed = Math.hypot(this.vx, this.vy);
            const maxSpeed = 3;
            if (speed > maxSpeed) {
              this.vx = (this.vx / speed) * maxSpeed;
              this.vy = (this.vy / speed) * maxSpeed;
            }
          }
        }
      }

      pulse() {
        this.glowIntensity = 0.5 + Math.sin(Date.now() * this.pulseSpeed + this.phase) * 0.5;
      }

      draw() {
        const currentColor = this.baseColor[this.colorIndex];
        const pulseColor = this.colorIndex === 0 ? 'rgba(56, 189, 248, 1)' : 
                          this.colorIndex === 1 ? 'rgba(168, 85, 247, 1)' : 
                          this.colorIndex === 2 ? 'rgba(99, 102, 241, 1)' : 
                          'rgba(16, 185, 129, 1)';

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius * this.glowIntensity, 0, Math.PI * 2);
        ctx.fillStyle = pulseColor;
        ctx.shadowBlur = 15 + this.glowIntensity * 20;
        ctx.shadowColor = pulseColor.replace('1)', '0.6)');
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const gridNodes = [];
    for (let i = 0; i < nodeCount; i++) {
      gridNodes.push(new HolographicNode());
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(6, 8, 20, 0.15)';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < gridNodes.length; i++) {
        const node = gridNodes[i];
        node.pulse();
        node.update(mouse);
        node.draw();

        for (let j = i + 1; j < gridNodes.length; j++) {
          const node2 = gridNodes[j];
          const dx = node.x - node2.x;
          const dy = node.y - node2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.15;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(node2.x, node2.y);
            const gradient = ctx.createLinearGradient(node.x, node.y, node2.x, node2.y);
            gradient.addColorStop(0, `rgba(99, 102, 241, ${alpha})`);
            gradient.addColorStop(1, `rgba(168, 85, 247, ${alpha * 0.5})`);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.5 + alpha * 2;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[-5] opacity-50"
    />
  );
}
