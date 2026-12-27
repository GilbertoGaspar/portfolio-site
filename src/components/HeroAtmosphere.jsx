import { useEffect, useRef } from 'react';

export default function HeroAtmosphere({ mode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = null;
    let isVisible = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
    };

    resize();
    window.addEventListener('resize', resize);

    // Night mode particles: pixel stars, warm amber rising embers, rooftop beacons
    const stars = Array.from({ length: 24 }, (_, i) => ({
      x: ((i * 37 + 11) % 97) / 100,
      y: ((i * 23 + 7) % 44) / 100,
      size: i % 4 === 0 ? 3 : 2,
      speed: 0.0012 + (i % 5) * 0.00045,
      phase: i * 1.15,
      tint: i % 3 === 0 ? '#a9bdb9' : '#e9efe8',
    }));

    const embers = Array.from({ length: 14 }, (_, i) => ({
      x: 0.45 + ((i * 19 + 5) % 52) / 100,
      y: 0.25 + ((i * 29 + 13) % 72) / 100,
      size: i % 3 === 0 ? 3 : 2,
      vy: 0.14 + (i % 4) * 0.06,
      drift: 0.25 + (i % 3) * 0.12,
      phase: i * 0.9,
      color: i % 2 === 0 ? '#e9a64a' : '#f6bd35',
    }));

    const beacons = [
      { x: 0.78, y: 0.22, period: 2600, offset: 0 },
      { x: 0.91, y: 0.31, period: 3200, offset: 1100 },
    ];

    // Day mode particles: slow pixel clouds + sunlit steam/motes
    const clouds = [
      { x: 0.08, y: 0.14, scale: 1.0, speed: 0.09 },
      { x: 0.36, y: 0.23, scale: 0.78, speed: 0.065 },
      { x: 0.62, y: 0.11, scale: 0.88, speed: 0.075 },
    ];

    const wisps = Array.from({ length: 11 }, (_, i) => ({
      x: 0.52 + ((i * 17 + 7) % 44) / 100,
      y: 0.25 + ((i * 31 + 3) % 68) / 100,
      size: i % 3 === 0 ? 3 : 2,
      vy: 0.16 + (i % 4) * 0.05,
      phase: i * 1.1,
      color: i % 2 === 0 ? '#fffbf0' : '#f6bd35',
    }));

    const drawPixelCloud = (cx, cy, s) => {
      const p = Math.round(6 * s);
      const x = Math.round(cx);
      const y = Math.round(cy);

      // Soft cream-tan underside
      ctx.fillStyle = 'rgba(220, 203, 165, 0.32)';
      ctx.fillRect(x + p, y + p * 2, p * 9, p);

      // Stepped pixel cloud silhouette
      ctx.fillStyle = 'rgba(255, 251, 240, 0.52)';
      ctx.fillRect(x + p * 2, y, p * 4, p);
      ctx.fillRect(x + p, y + p, p * 8, p);
      ctx.fillRect(x, y + p * 2, p * 10, p);
    };

    const render = (now) => {
      if (!isVisible) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (mode === 'night') {
        // Twinkling pixel stars
        for (const s of stars) {
          const alpha = 0.18 + 0.52 * (0.5 + 0.5 * Math.sin(now * s.speed + s.phase));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.tint;
          ctx.fillRect(Math.round(s.x * width), Math.round(s.y * height), s.size, s.size);
        }

        // Rising warm amber city embers / steam motes on the right
        for (const e of embers) {
          e.y -= e.vy / Math.max(height, 400);
          if (e.y < 0.08) {
            e.y = 0.96;
          }
          const px = Math.round(
            e.x * width + Math.sin(now * 0.001 + e.phase) * 8 * e.drift
          );
          const py = Math.round(e.y * height);
          const edgeFade = Math.min(1, (e.y - 0.08) * 5, (1 - e.y) * 5);
          ctx.globalAlpha = Math.max(0, 0.42 * edgeFade);
          ctx.fillStyle = e.color;
          ctx.fillRect(px, py, e.size, e.size);
        }

        // Subtle rooftop skyline beacons
        for (const b of beacons) {
          const t = ((now + b.offset) % b.period) / b.period;
          const pulse = t < 0.2 ? Math.sin((t / 0.2) * Math.PI) : 0;
          if (pulse > 0.05) {
            const bx = Math.round(b.x * width);
            const by = Math.round(b.y * height);
            ctx.globalAlpha = 0.22 * pulse;
            ctx.fillStyle = '#e9a64a';
            ctx.fillRect(bx - 2, by - 2, 6, 6);
            ctx.globalAlpha = 0.85 * pulse;
            ctx.fillStyle = '#ff6b57';
            ctx.fillRect(bx, by, 2, 2);
          }
        }
      } else {
        // Day mode: slow drifting stepped pixel clouds
        ctx.globalAlpha = 1;
        for (const cl of clouds) {
          cl.x += cl.speed / Math.max(width, 800);
          if (cl.x > 1.12) cl.x = -0.15;
          drawPixelCloud(cl.x * width, cl.y * height, cl.scale);
        }

        // Gentle sunlit motes & fire-escape coffee steam wisps
        for (const w of wisps) {
          w.y -= w.vy / Math.max(height, 400);
          if (w.y < 0.14) w.y = 0.92;
          const wx = Math.round(w.x * width + Math.sin(now * 0.0014 + w.phase) * 7);
          const wy = Math.round(w.y * height);
          const edgeFade = Math.min(1, (w.y - 0.14) * 5, (0.95 - w.y) * 5);
          ctx.globalAlpha = Math.max(0, 0.48 * edgeFade);
          ctx.fillStyle = w.color;
          ctx.fillRect(wx, wy, w.size, w.size);
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(canvas);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className='hero-atmosphere' aria-hidden='true' />;
}
