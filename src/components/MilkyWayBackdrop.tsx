import { useEffect, useRef } from 'react';

interface MilkyWayBackdropProps {
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  parallaxOffset: { x: number; y: number };
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  depth: number;
  hue: 'white' | 'gold' | 'blue';
  inBand: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
}

export function MilkyWayBackdrop({
  theme,
  reducedMotion,
  parallaxOffset,
}: MilkyWayBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const parallaxRef = useRef(parallaxOffset);
  parallaxRef.current = parallaxOffset;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Deterministic seeded stars so layout feels intentional and lush
    const stars: Star[] = [];
    let seed = 42026;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    const initStars = (w: number, h: number) => {
      stars.length = 0;
      const total = Math.min(280, Math.max(150, Math.floor((w * h) / 5200)));

      for (let i = 0; i < total; i++) {
        // Place ~48% of stars clustered along the diagonal Milky Way dust band
        const inBand = i < total * 0.48;
        let x: number;
        let y: number;
        if (inBand) {
          const t = rand();
          const spread = (rand() - 0.5) * 0.34 + (rand() - 0.5) * 0.18;
          x = t * w;
          y = (0.82 - t * 0.64 + spread) * h;
        } else {
          x = rand() * w;
          y = rand() * h;
        }

        const hueRoll = rand();
        const hue: Star['hue'] =
          hueRoll < 0.22 ? 'gold' : hueRoll < 0.52 ? 'blue' : 'white';

        stars.push({
          x,
          y,
          r: inBand ? 0.55 + rand() * 1.35 : 0.45 + rand() * 1.15,
          baseAlpha: inBand ? 0.25 + rand() * 0.68 : 0.16 + rand() * 0.52,
          twinkleSpeed: 0.45 + rand() * 1.4,
          phase: rand() * Math.PI * 2,
          depth: 0.2 + rand() * 0.85,
          hue,
          inBand,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars(width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let shootingStar: ShootingStar | null = null;
    let nextShootTime = 4.5;

    const drawNebula = (px: number, py: number) => {
      if (theme === 'light') {
        // Crisp observatory star-chart light backdrop
        const bg = ctx.createLinearGradient(0, 0, width, height);
        bg.addColorStop(0, '#F5F7FB');
        bg.addColorStop(0.5, '#EEF2F8');
        bg.addColorStop(1, '#F6F4EF');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);

        // Subtle astronomical warm-gold & slate-blue galactic wash
        const core = ctx.createRadialGradient(
          width * 0.5 + px * 0.2,
          height * 0.5 + py * 0.2,
          20,
          width * 0.5 + px * 0.2,
          height * 0.5 + py * 0.2,
          Math.max(width, height) * 0.48
        );
        core.addColorStop(0, 'rgba(180, 83, 9, 0.08)');
        core.addColorStop(0.5, 'rgba(37, 99, 235, 0.04)');
        core.addColorStop(1, 'rgba(246, 246, 249, 0)');
        ctx.fillStyle = core;
        ctx.fillRect(0, 0, width, height);
        return;
      }

      // Deep Milky Way cosmic void
      const base = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      base.addColorStop(0, '#0B0F1E');
      base.addColorStop(0.55, '#050711');
      base.addColorStop(1, '#020308');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);

      // Sweeping diagonal Milky Way galactic band (multiple soft atmospheric clouds)
      const bandNodes = [
        { cx: 0.16, cy: 0.78, rx: 0.36, color: 'rgba(38, 72, 138, 0.16)' },
        { cx: 0.36, cy: 0.62, rx: 0.38, color: 'rgba(26, 66, 98, 0.16)' },
        { cx: 0.5, cy: 0.5, rx: 0.34, color: 'rgba(245, 184, 46, 0.11)' },
        { cx: 0.68, cy: 0.36, rx: 0.4, color: 'rgba(46, 78, 152, 0.15)' },
        { cx: 0.86, cy: 0.2, rx: 0.34, color: 'rgba(148, 114, 58, 0.1)' },
      ];

      bandNodes.forEach((cloud, idx) => {
        const cx = width * cloud.cx + px * (0.14 + idx * 0.04);
        const cy = height * cloud.cy + py * (0.14 + idx * 0.04);
        const radius = Math.max(width, height) * cloud.rx;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, cloud.color);
        grad.addColorStop(0.6, cloud.color.replace(/0\.\d+\)$/, '0.03)'));
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });
    };

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const px = parallaxRef.current.x;
      const py = parallaxRef.current.y;

      drawNebula(px, py);

      // Render multi-depth starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = (s.x + px * s.depth * 0.55 + width) % width;
        const sy = (s.y + py * s.depth * 0.55 + height) % height;

        const twinkle = reducedMotion
          ? 1
          : 0.68 + 0.32 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        if (theme === 'light') {
          ctx.fillStyle =
            s.hue === 'gold'
              ? `rgba(180, 83, 9, ${alpha * 0.42})`
              : s.hue === 'blue'
                ? `rgba(37, 99, 235, ${alpha * 0.32})`
                : `rgba(30, 41, 59, ${alpha * 0.25})`;
        } else {
          ctx.fillStyle =
            s.hue === 'gold'
              ? `rgba(255, 224, 152, ${alpha})`
              : s.hue === 'blue'
                ? `rgba(196, 224, 255, ${alpha})`
                : `rgba(244, 246, 255, ${alpha})`;
        }

        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle cross-glint on the brightest stars in dark mode
        if (theme === 'dark' && s.r > 1.55 && alpha > 0.65) {
          ctx.strokeStyle = `rgba(255, 245, 220, ${alpha * 0.28})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(sx - 4.5, sy);
          ctx.lineTo(sx + 4.5, sy);
          ctx.moveTo(sx, sy - 4.5);
          ctx.lineTo(sx, sy + 4.5);
          ctx.stroke();
        }
      }

      // Occasional delicate shooting star in dark mode (disabled in reducedMotion)
      if (theme === 'dark' && !reducedMotion) {
        if (!shootingStar && t > nextShootTime) {
          shootingStar = {
            x: width * (0.2 + Math.random() * 0.65),
            y: height * (0.06 + Math.random() * 0.28),
            vx: -320 - Math.random() * 140,
            vy: 145 + Math.random() * 80,
            life: 0,
            maxLife: 0.72,
            length: 78 + Math.random() * 44,
          };
          nextShootTime = t + 7 + Math.random() * 8;
        }

        if (shootingStar) {
          shootingStar.life += 0.016;
          shootingStar.x += shootingStar.vx * 0.016;
          shootingStar.y += shootingStar.vy * 0.016;
          const progress = shootingStar.life / shootingStar.maxLife;

          if (progress >= 1) {
            shootingStar = null;
          } else {
            const fade = Math.sin(progress * Math.PI);
            const norm = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
            const tailX = shootingStar.x - (shootingStar.vx / norm) * shootingStar.length;
            const tailY = shootingStar.y - (shootingStar.vy / norm) * shootingStar.length;

            const grad = ctx.createLinearGradient(
              shootingStar.x,
              shootingStar.y,
              tailX,
              tailY
            );
            grad.addColorStop(0, `rgba(255, 244, 214, ${0.85 * fade})`);
            grad.addColorStop(1, 'rgba(255, 244, 214, 0)');

            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();
          }
        }
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderFrame(0);
    } else {
      animId = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
