import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  type: 'confetti' | 'heart' | 'sparkle';
  rotation: number;
  rotationSpeed: number;
}

export default function CelebrationOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const colors = [
      'oklch(0.85 0.15 350)', // pink
      'oklch(0.80 0.15 280)', // purple
      'oklch(0.85 0.12 60)',  // yellow
      'oklch(0.80 0.15 180)', // cyan
      'oklch(0.85 0.15 120)', // green
    ];

    // Create initial burst of particles
    const createParticles = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      for (let i = 0; i < 80; i++) {
        const angle = (Math.PI * 2 * i) / 80;
        const velocity = 3 + Math.random() * 4;
        const type = Math.random() < 0.4 ? 'heart' : Math.random() < 0.7 ? 'confetti' : 'sparkle';
        
        particles.push({
          x: centerX,
          y: centerY,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 2,
          life: 1,
          maxLife: 120 + Math.random() * 60,
          size: type === 'heart' ? 12 + Math.random() * 8 : 6 + Math.random() * 6,
          color: colors[Math.floor(Math.random() * colors.length)],
          type,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
        });
      }
    };

    createParticles();

    // Animation loop
    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Update physics
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15; // gravity
        p.vx *= 0.99; // air resistance
        p.life++;
        p.rotation += p.rotationSpeed;

        // Remove dead particles
        if (p.life > p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        // Calculate opacity
        const opacity = 1 - (p.life / p.maxLife);
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = opacity;

        // Draw based on type
        if (p.type === 'heart') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          const size = p.size;
          ctx.moveTo(0, size / 4);
          ctx.bezierCurveTo(-size / 2, -size / 4, -size, size / 8, 0, size);
          ctx.bezierCurveTo(size, size / 8, size / 2, -size / 4, 0, size / 4);
          ctx.fill();
        } else if (p.type === 'sparkle') {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          for (let j = 0; j < 4; j++) {
            const angle = (Math.PI / 2) * j;
            const x = Math.cos(angle) * p.size;
            const y = Math.sin(angle) * p.size;
            if (j === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.fill();
        } else {
          // confetti
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10"
      aria-hidden="true"
    />
  );
}
