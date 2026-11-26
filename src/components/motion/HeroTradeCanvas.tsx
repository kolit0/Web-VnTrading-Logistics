import { useEffect, useRef } from 'react';

interface NodePoint {
  xFrac: number;
  yFrac: number;
  vx: number;
  vy: number;
  r: number;
  emerald: boolean;
}

export default function HeroTradeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 28 : 46;
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, (_, i) => ({
      xFrac: ((i * 73 + 17) % 100) / 100,
      yFrac: ((i * 41 + 29) % 100) / 100,
      vx: (((i % 5) - 2) * 0.00012) || 0.00009,
      vy: (((i % 7) - 3) * 0.00009) || -0.00008,
      r: i % 5 === 0 ? 2.4 : 1.5,
      emerald: i % 4 === 0,
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;
    let dampedX = 0;
    let dampedY = 0;
    let rafId = 0;
    let inView = true;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      dampedX += (pointerX - dampedX) * 0.045;
      dampedY += (pointerY - dampedY) * 0.045;
      const offsetX = dampedX * 18;
      const offsetY = dampedY * 14;

      // Subtle architectural maritime orbital arcs
      const arcCx = width * 0.72 + offsetX * 0.6;
      const arcCy = height * 0.45 + offsetY * 0.6;
      ctx.save();
      ctx.strokeStyle = 'rgba(37, 107, 224, 0.14)';
      ctx.lineWidth = 1;
      [width * 0.24, width * 0.36, width * 0.48].forEach((radius, idx) => {
        ctx.beginPath();
        ctx.setLineDash(idx === 1 ? [6, 8] : []);
        ctx.arc(arcCx, arcCy, Math.max(120, radius), 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      const maxDist = isMobile ? 125 : 175;
      const positions = nodes.map((n) => {
        if (!prefersReduced) {
          n.xFrac += n.vx;
          n.yFrac += n.vy;
          if (n.xFrac < 0.02 || n.xFrac > 0.98) n.vx *= -1;
          if (n.yFrac < 0.04 || n.yFrac > 0.96) n.vy *= -1;
        }
        return {
          x: n.xFrac * width + offsetX * (n.emerald ? 1.1 : 0.75),
          y: n.yFrac * height + offsetY * (n.emerald ? 1.1 : 0.75),
          r: n.r,
          emerald: n.emerald,
        };
      });

      // Proximity logistics connections
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const dx = positions[j].x - positions[i].x;
          const dy = positions[j].y - positions[i].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            const isEmeraldLink = positions[i].emerald || positions[j].emerald;
            ctx.strokeStyle = isEmeraldLink
              ? `rgba(56, 201, 94, ${alpha.toFixed(3)})`
              : `rgba(117, 168, 251, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(positions[i].x, positions[i].y);
            ctx.lineTo(positions[j].x, positions[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw geodesic hubs + traveling cargo pulse
      positions.forEach((p, idx) => {
        ctx.fillStyle = p.emerald ? 'rgba(56, 201, 94, 0.72)' : 'rgba(117, 168, 251, 0.52)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReduced && p.emerald && idx % 8 === 0) {
          const pulseR = p.r + ((time * 0.4 + idx) % 10);
          const pulseAlpha = Math.max(0, 0.35 - (pulseR - p.r) * 0.035);
          ctx.strokeStyle = `rgba(56, 201, 94, ${pulseAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulseR, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    };

    const tick = () => {
      if (!inView || prefersReduced) return;
      time += 0.035;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !prefersReduced) {
          cancelAnimationFrame(rafId);
          rafId = window.requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="vn-hero__canvas" aria-hidden="true" />;
}
