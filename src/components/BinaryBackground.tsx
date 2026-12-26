import React, { useEffect, useRef } from 'react';

interface BinaryStream {
  x: number;
  y: number;
  speed: number;
  length: number;
  chars: string[];
  fontSize: number;
  charSpacing: number;
  baseAlpha: number;
  palette: 'accent' | 'neutral' | 'muted';
  mutationTimer: number;
  mutationInterval: number;
}

export const BinaryBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isDark = document.documentElement.dataset.theme === 'dark';

    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.dataset.theme === 'dark';
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const streams: BinaryStream[] = [];
    const getRandomChar = (): string => (Math.random() > 0.5 ? '1' : '0');

    const createStream = (columnX?: number, initialY?: number): BinaryStream => {
      const length = Math.floor(7 + Math.random() * 14);
      const chars: string[] = [];
      for (let i = 0; i < length; i++) chars.push(getRandomChar());

      const fontSize = Math.floor(14 + Math.random() * 3.5);
      const charSpacing = fontSize * 1.35;
      const speed = 0.45 + Math.random() * 0.95;

      const rand = Math.random();
      const palette: BinaryStream['palette'] =
        rand < 0.5 ? 'accent' : rand < 0.85 ? 'neutral' : 'muted';
      const baseAlpha = 0.06 + Math.random() * 0.12;
      const streamHeight = length * charSpacing;
      const x = columnX ?? Math.random() * width;
      const y = initialY ?? -streamHeight - Math.random() * (height * 0.5);

      return {
        x,
        y,
        speed,
        length,
        chars,
        fontSize,
        charSpacing,
        baseAlpha,
        palette,
        mutationTimer: 0,
        mutationInterval: Math.floor(10 + Math.random() * 20),
      };
    };

    const resize = () => {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetColumns = Math.max(
        10,
        Math.min(36, Math.floor(width / (width < 640 ? 36 : 52)))
      );

      streams.length = 0;
      const colWidth = width / targetColumns;
      for (let i = 0; i < targetColumns; i++) {
        const colX = i * colWidth + (Math.random() - 0.5) * (colWidth * 0.5);
        const initY = Math.random() * height * 1.5 - height * 0.5;
        streams.push(createStream(colX, initY));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = 'top';

      for (let sIdx = 0; sIdx < streams.length; sIdx++) {
        const stream = streams[sIdx];
        const streamTotalHeight = stream.length * stream.charSpacing;
        ctx.font = `500 ${stream.fontSize}px "JetBrains Mono", monospace`;

        if (!reducedMotion) {
          stream.y += stream.speed * dt;
          stream.mutationTimer += dt;
          if (stream.mutationTimer >= stream.mutationInterval) {
            stream.mutationTimer = 0;
            const mutIdx = Math.floor(Math.random() * stream.length);
            stream.chars[mutIdx] = getRandomChar();
          }

          if (stream.y - streamTotalHeight > height + 40) {
            stream.y = -streamTotalHeight - Math.random() * 80;
            stream.speed = 0.45 + Math.random() * 0.95;
            stream.baseAlpha = 0.06 + Math.random() * 0.12;
          }
        }

        for (let cIdx = 0; cIdx < stream.length; cIdx++) {
          const charY = stream.y - cIdx * stream.charSpacing;
          if (charY < -30 || charY > height + 20) continue;

          const trailFactor = Math.pow(1 - cIdx / stream.length, 1.35);
          const isHead = cIdx === 0;
          const alphaScale = isDark ? 1 : 0.65;
          const alpha = isHead
            ? Math.min(0.4, stream.baseAlpha * 2.2) * alphaScale
            : Math.max(0.02, stream.baseAlpha * trailFactor) * alphaScale;

          if (isDark) {
            ctx.fillStyle =
              stream.palette === 'accent'
                ? isHead
                  ? `rgba(221, 214, 254, ${alpha})`
                  : `rgba(167, 123, 255, ${alpha})`
                : stream.palette === 'neutral'
                  ? `rgba(148, 163, 184, ${alpha})`
                  : `rgba(56, 189, 248, ${alpha})`;
          } else {
            ctx.fillStyle =
              stream.palette === 'accent'
                ? `rgba(109, 40, 217, ${alpha})`
                : `rgba(51, 65, 85, ${alpha * 0.8})`;
          }

          ctx.fillText(stream.chars[cIdx], stream.x, charY);
        }
      }

      if (!reducedMotion) {
        animationFrameId = requestAnimationFrame(drawFrame);
      }
    };

    animationFrameId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      mediaQuery.removeEventListener('change', handleMotionChange);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-75"
    />
  );
};
