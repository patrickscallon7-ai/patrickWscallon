import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  positive: boolean;
  alpha: number;
}

/**
 * Subtle charcoal-navy/burgundy market-tick particle field on the off-white hero.
 * DPR capped at 1.5, throttled to ~30fps, pauses when offscreen, tab hidden,
 * or prefers-reduced-motion is enabled.
 */
export const MarketParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let lastTime = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const seed = () => {
      const count = Math.min(30, Math.max(14, Math.floor((width * height) / 36000)));
      particles = Array.from({ length: count }, (_, i) => {
        const positive = i % 3 !== 0; // slight upward bias
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: positive ? -(0.18 + Math.random() * 0.26) : 0.14 + Math.random() * 0.2,
          size: Math.random() > 0.65 ? 3 : 2,
          positive,
          alpha: 0.14 + Math.random() * 0.22,
        };
      });
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const drawFrame = (now: number) => {
      if (!inView || !tabVisible || motionQuery.matches) {
        rafId = 0;
        return;
      }
      // Throttle to ~30fps
      if (now - lastTime >= 33) {
        lastTime = now;
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) p.y = height + 8;
          if (p.y > height + 8) p.y = -8;
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;

          ctx.fillStyle = p.positive
            ? `rgba(30, 47, 71, ${p.alpha.toFixed(3)})`
            : `rgba(124, 45, 54, ${(p.alpha * 0.78).toFixed(3)})`;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        }
      }
      rafId = window.requestAnimationFrame(drawFrame);
    };

    const startIfReady = () => {
      if (!rafId && inView && tabVisible && !motionQuery.matches) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView) {
          startIfReady();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );

    const onVisibility = () => {
      tabVisible = !document.hidden;
      if (tabVisible) {
        startIfReady();
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    resize();
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    startIfReady();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="market-particle-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
