import { useEffect, useRef } from 'react';

export default function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const columns = Math.floor(width / 20);
    const drops = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = {
        y: Math.random() * -height,
        x: i * 20,
        length: Math.random() * 30 + 10,
        speed: Math.random() * 5 + 3,
        color: Math.random() > 0.5
          ? 'rgba(0, 255, 65, '
          : 'rgba(0, 180, 45, ', // Matrix green shades
        opacity: Math.random() * 0.8 + 0.2,
        trailLength: 0,
        glitchOffset: 0,
      };
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const newColumns = Math.floor(width / 20);

      while (drops.length < newColumns) {
        drops.push({
          y: Math.random() * -height,
          x: drops.length * 20,
          length: Math.random() * 30 + 10,
          speed: Math.random() * 5 + 3,
          color: Math.random() > 0.5
            ? 'rgba(0, 255, 65, '
            : 'rgba(0, 180, 45, ',
          opacity: Math.random() * 0.8 + 0.2,
          trailLength: 0,
          glitchOffset: 0,
        });
      }

      while (drops.length > newColumns) {
        drops.pop();
      }
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 15, 5, 0.05)';
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < drops.length; i++) {
        const drop = drops[i];

        drop.trailLength = Math.max(0, drop.trailLength - 0.5);

        const isGlitched = Math.random() < 0.02;
        if (isGlitched) {
          drop.glitchOffset = (Math.random() - 0.5) * 40;
        }

        ctx.save();
        ctx.strokeStyle = drop.color + drop.opacity + ')';
        ctx.lineWidth = 1;
        ctx.lineCap = 'round';

        if (drop.y > height + drop.length) {
          drop.y = Math.random() * -100;
          drop.length = Math.random() * 30 + 10;
          drop.trailLength = 0;
        } else {
          drop.y += drop.speed;

          if (drop.trailLength < 10) {
            const gradient = ctx.createLinearGradient(
              drop.x - drop.glitchOffset,
              drop.y - drop.length,
              drop.x - drop.glitchOffset,
              drop.y
            );
            gradient.addColorStop(0, drop.color + '1)');
            gradient.addColorStop(0.5, drop.color + '0.5)');
            gradient.addColorStop(1, drop.color + '0)');
            ctx.strokeStyle = gradient;
          }

          ctx.beginPath();
          ctx.moveTo(drop.x - drop.glitchOffset, drop.y);
          ctx.lineTo(drop.x - drop.glitchOffset, drop.y - drop.length);
          ctx.stroke();

          drop.trailLength++;
        }

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[-5] opacity-60"
    />
  );
}
