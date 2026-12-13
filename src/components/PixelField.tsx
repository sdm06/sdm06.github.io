import { useEffect, useRef } from 'react';

type PixelParticle = {
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  size: number;
  alpha: number;
  fade: number;
  speed: number;
  phase: number;
  color: readonly [number, number, number];
  accent: boolean;
};

const colors: readonly (readonly [number, number, number])[] = [
  [36, 58, 104],
  [46, 72, 128],
  [56, 86, 152],
  [66, 100, 176],
];

const accentColors: readonly (readonly [number, number, number])[] = [
  [122, 162, 247],
  [187, 154, 247],
  [158, 206, 106],
];

const particleCount = 132;
const maxRadius = 4 + Math.sqrt(particleCount - 1) * 4.4;

export function PixelField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frameId = 0;

    const pointer = { x: width / 2, y: height / 2, active: false };

    const particles: PixelParticle[] = Array.from({ length: particleCount }, (_, index) => {
      const angle = index * 2.399963229728653;
      const radius = 4 + Math.sqrt(index) * 4.4;
      const accent = index % 11 === 0;

      return {
        x: pointer.x + Math.cos(angle) * radius,
        y: pointer.y + Math.sin(angle) * radius,
        offsetX: Math.cos(angle) * radius,
        offsetY: Math.sin(angle) * radius,
        size: accent ? 8 : index % 6 === 0 ? 8 : index % 2 === 0 ? 7 : 6,
        alpha: accent ? 0.34 : 0.3 + (index % 5) * 0.06,
        fade: 1 - (radius / maxRadius) * 0.5,
        speed: 0.06 + (index % 7) * 0.006,
        phase: index * 0.61,
        color: accent
          ? accentColors[Math.floor(index / 11) % accentColors.length]
          : colors[index % colors.length],
        accent,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const render = (time: number) => {
      if (!document.hidden) {
        context.globalCompositeOperation = 'destination-out';
        context.fillStyle = 'rgba(0, 0, 0, 0.28)';
        context.fillRect(0, 0, width, height);
        context.globalCompositeOperation = 'source-over';

        const driftX = pointer.active ? 0 : Math.sin(time / 1300) * 55;
        const driftY = pointer.active ? 0 : Math.cos(time / 1050) * 40;
        const targetX = pointer.x + driftX;
        const targetY = pointer.y + driftY;

        for (const particle of particles) {
          const wobbleX = Math.sin(time / 620 + particle.phase) * 2;
          const wobbleY = Math.cos(time / 740 + particle.phase) * 2;
          const nextX = targetX + particle.offsetX + wobbleX;
          const nextY = targetY + particle.offsetY + wobbleY;

          particle.x += (nextX - particle.x) * particle.speed;
          particle.y += (nextY - particle.y) * particle.speed;

          const [red, green, blue] = particle.color;
          const pulse = particle.accent
            ? 0.55 + Math.sin(time / 720 + particle.phase) * 0.45
            : 1;
          context.fillStyle = `rgb(${red}, ${green}, ${blue})`;
          context.globalAlpha =
            particle.alpha * particle.fade * (pointer.active ? 1 : 0.42) * pulse;
          context.fillRect(
            Math.round(particle.x),
            Math.round(particle.y),
            particle.size,
            particle.size,
          );
        }

        context.globalAlpha = 1;
      }

      frameId = window.requestAnimationFrame(render);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      context.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <canvas
      className="pixel-field pointer-events-none fixed inset-0 z-0 opacity-[0.78]"
      ref={canvasRef}
      aria-hidden="true"
    />
  );
}
