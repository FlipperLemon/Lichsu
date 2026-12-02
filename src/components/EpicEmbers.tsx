import { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  hue: 'gold' | 'crimson';
}

export function EpicEmbers({ density = 34 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnEmber = (randomY = false): Ember => ({
      x: Math.random() * (width || 1200),
      y: randomY ? Math.random() * (height || 600) : (height || 600) + 10,
      vx: (Math.random() - 0.35) * 0.45,
      vy: -(0.35 + Math.random() * 0.85),
      radius: 0.9 + Math.random() * 2.1,
      alpha: 0.25 + Math.random() * 0.65,
      decay: 0.0012 + Math.random() * 0.0022,
      hue: Math.random() > 0.32 ? 'gold' : 'crimson',
    });

    resize();
    const embers: Ember[] = Array.from({ length: density }, () =>
      spawnEmber(true)
    );

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx + Math.sin(e.y * 0.018) * 0.22;
        e.y += e.vy;
        e.alpha -= e.decay;

        if (e.alpha <= 0 || e.y < -12) {
          embers[i] = spawnEmber(false);
          continue;
        }

        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        if (e.hue === 'gold') {
          ctx.fillStyle = `rgba(226, 173, 76, ${e.alpha})`;
          ctx.shadowColor = 'rgba(212, 163, 75, 0.7)';
        } else {
          ctx.fillStyle = `rgba(220, 76, 62, ${e.alpha})`;
          ctx.shadowColor = 'rgba(185, 28, 28, 0.65)';
        }
        ctx.shadowBlur = 8;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    animationId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationId);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
