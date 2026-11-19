import React, { useEffect, useRef } from 'react';

interface BinaryParticle {
  x: number;
  y: number;
  char: '0' | '1';
  speedY: number;
  driftX: number;
  driftFreq: number;
  driftPhase: number;
  fontSize: number;
  baseOpacity: number;
  currentOpacity: number;
  opacityDir: number;
  colorType: 'purple' | 'blue' | 'mixed';
  glowRadius: number;
}

export const BinaryBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const particles: BinaryParticle[] = [];

    const initParticle = (p?: Partial<BinaryParticle>): BinaryParticle => {
      const isPurple = Math.random() > 0.45;
      const isMixed = Math.random() > 0.8;
      const colorType: 'purple' | 'blue' | 'mixed' = isMixed ? 'mixed' : (isPurple ? 'purple' : 'blue');

      const speedDirection = Math.random() > 0.3 ? -1 : 1; // 70% float upwards, 30% float downwards
      const baseSpeed = 0.2 + Math.random() * 0.45;

      return {
        x: p?.x ?? Math.random() * width,
        y: p?.y ?? Math.random() * height,
        char: Math.random() > 0.5 ? '1' : '0',
        speedY: speedDirection * baseSpeed,
        driftX: (Math.random() - 0.5) * 0.25,
        driftFreq: 0.005 + Math.random() * 0.015,
        driftPhase: Math.random() * Math.PI * 2,
        fontSize: Math.floor(13 + Math.random() * 9), // 13px - 22px
        baseOpacity: 0.08 + Math.random() * 0.28,     // Restrained, subtle opacity
        currentOpacity: Math.random() * 0.3,
        opacityDir: Math.random() > 0.5 ? 0.003 : -0.003,
        colorType,
        glowRadius: 3 + Math.random() * 6,
      };
    };

    const resize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);

      // Low density: ~1 particle per 28,000 pixels
      const targetCount = Math.max(25, Math.min(65, Math.floor((width * height) / 28000)));

      particles.length = 0;
      for (let i = 0; i < targetCount; i++) {
        particles.push(initParticle());
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2);
      lastTime = now;

      // Clear with transparent layer
      ctx.clearRect(0, 0, width, height);

      // Render & update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          // Floating motion
          p.y += p.speedY * dt;
          p.driftPhase += p.driftFreq * dt;
          p.x += (p.driftX + Math.sin(p.driftPhase) * 0.3) * dt;

          // Opacity pulsing
          p.currentOpacity += p.opacityDir * dt;
          if (p.currentOpacity > p.baseOpacity) {
            p.opacityDir = -Math.abs(p.opacityDir);
          } else if (p.currentOpacity < 0.04) {
            p.opacityDir = Math.abs(p.opacityDir);
            // Randomly switch digit on low opacity
            if (Math.random() > 0.6) {
              p.char = p.char === '1' ? '0' : '1';
            }
          }

          // Screen wrap
          if (p.y < -30) {
            p.y = height + 20;
            p.x = Math.random() * width;
          } else if (p.y > height + 30) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 20;
          if (p.x > width + 30) p.x = -20;
        }

        // Color selection
        let fill = '';
        let glow = '';
        const alpha = Math.max(0.04, Math.min(0.4, p.currentOpacity));

        if (p.colorType === 'purple') {
          fill = `rgba(166, 107, 255, ${alpha})`;
          glow = `rgba(166, 107, 255, ${alpha * 0.7})`;
        } else if (p.colorType === 'blue') {
          fill = `rgba(52, 125, 255, ${alpha})`;
          glow = `rgba(52, 125, 255, ${alpha * 0.7})`;
        } else {
          fill = `rgba(195, 170, 255, ${alpha})`;
          glow = `rgba(100, 160, 255, ${alpha * 0.7})`;
        }

        ctx.save();
        ctx.font = `500 ${p.fontSize}px 'JetBrains Mono', monospace`;
        ctx.fillStyle = fill;
        ctx.shadowColor = glow;
        ctx.shadowBlur = p.glowRadius;
        ctx.fillText(p.char, p.x, p.y);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    // Pause animation when tab is inactive to save battery/GPU
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        lastTime = performance.now();
        animationFrameId = requestAnimationFrame(render);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      mediaQuery.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
