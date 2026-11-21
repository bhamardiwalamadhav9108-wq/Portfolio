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
  palette: 'purple' | 'blue' | 'cyan' | 'matrixAccent';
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

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Accessibility: prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mediaQuery.matches;

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const streams: BinaryStream[] = [];

    // Random binary character generator
    const getRandomChar = (): string => (Math.random() > 0.5 ? '1' : '0');

    // Create a new stream configuration
    const createStream = (columnX?: number, initialY?: number): BinaryStream => {
      const length = Math.floor(7 + Math.random() * 16); // 7 to 22 characters
      const chars: string[] = [];
      for (let i = 0; i < length; i++) {
        chars.push(getRandomChar());
      }

      const fontSize = Math.floor(14 + Math.random() * 4.5); // 14px - 18px (~10% larger for improved presence)
      const charSpacing = fontSize * 1.35;
      const speed = 0.45 + Math.random() * 1.1; // Gentle, atmospheric flow

      // Palette weighting: primarily purple & blue, with selective matrix accents
      const rand = Math.random();
      let palette: BinaryStream['palette'] = 'purple';
      if (rand < 0.42) {
        palette = 'purple';
      } else if (rand < 0.78) {
        palette = 'blue';
      } else if (rand < 0.90) {
        palette = 'cyan';
      } else {
        palette = 'matrixAccent'; // Selective soft matrix green highlight
      }

      // Restrained opacity for high contrast readability
      const baseAlpha = 0.08 + Math.random() * 0.16;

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
        mutationInterval: Math.floor(8 + Math.random() * 20),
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

      ctx.scale(dpr, dpr);

      // Adaptive stream density:
      // Mobile (~380px): ~10-14 streams
      // Tablet (~768px): ~20-25 streams
      // Desktop (~1440px+): ~32-48 streams
      const targetColumns = Math.max(
        10,
        Math.min(46, Math.floor(width / (width < 640 ? 32 : 45)))
      );

      streams.length = 0;
      const colWidth = width / targetColumns;

      for (let i = 0; i < targetColumns; i++) {
        const colX = i * colWidth + (Math.random() - 0.5) * (colWidth * 0.5);
        // Stagger initial Y across full canvas height for immediate ambient feel
        const initY = Math.random() * height * 1.5 - height * 0.5;
        streams.push(createStream(colX, initY));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.67, 2.5); // Normalized to ~60fps
      lastTime = now;

      // Clear full canvas with transparency
      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = 'top';

      for (let sIdx = 0; sIdx < streams.length; sIdx++) {
        const stream = streams[sIdx];
        const streamTotalHeight = stream.length * stream.charSpacing;
        ctx.font = `500 ${stream.fontSize}px "JetBrains Mono", monospace`;

        if (!reducedMotion) {
          // Flow downwards smoothly
          stream.y += stream.speed * dt;

          // Mutate random character periodically for organic code flicker
          stream.mutationTimer += dt;
          if (stream.mutationTimer >= stream.mutationInterval) {
            stream.mutationTimer = 0;
            const mutIdx = Math.floor(Math.random() * stream.length);
            stream.chars[mutIdx] = getRandomChar();
          }

          // Reset when stream fully leaves bottom of viewport
          if (stream.y - streamTotalHeight > height + 40) {
            stream.y = -streamTotalHeight - Math.random() * 80;
            stream.speed = 0.45 + Math.random() * 1.1;
            stream.baseAlpha = 0.08 + Math.random() * 0.16;
            // Shift palette on recycle
            const r = Math.random();
            stream.palette = r < 0.42 ? 'purple' : r < 0.78 ? 'blue' : r < 0.9 ? 'cyan' : 'matrixAccent';
          }
        }

        // Render each character in the stream from head to tail
        for (let cIdx = 0; cIdx < stream.length; cIdx++) {
          const charY = stream.y - cIdx * stream.charSpacing;

          // Skip rendering if off screen
          if (charY < -30 || charY > height + 20) continue;

          // Trailing fade curve: leading head is brightest, trailing tail dissolves into darkness
          const trailFactor = Math.pow(1 - cIdx / stream.length, 1.35);
          const isLeadingHead = cIdx === 0;

          let charAlpha: number;
          let fillStyle: string;

          if (isLeadingHead) {
            // Luminous head character with soft glow
            charAlpha = Math.min(0.48, stream.baseAlpha * 2.4);
            if (stream.palette === 'matrixAccent') {
              fillStyle = `rgba(110, 231, 183, ${charAlpha})`; // Mint green accent tip
            } else if (stream.palette === 'cyan') {
              fillStyle = `rgba(147, 230, 253, ${charAlpha})`; // Cyan
            } else if (stream.palette === 'purple') {
              fillStyle = `rgba(233, 213, 255, ${charAlpha})`; // Luminous lavender/white
            } else {
              fillStyle = `rgba(191, 219, 254, ${charAlpha})`; // Luminous ice-blue
            }
          } else {
            // Trailing body
            charAlpha = Math.max(0.02, stream.baseAlpha * trailFactor);
            if (stream.palette === 'purple') {
              fillStyle = `rgba(166, 107, 255, ${charAlpha})`;
            } else if (stream.palette === 'blue') {
              fillStyle = `rgba(52, 125, 255, ${charAlpha})`;
            } else if (stream.palette === 'cyan') {
              fillStyle = `rgba(56, 189, 248, ${charAlpha})`;
            } else {
              // Delicate matrix green fading to deep teal
              fillStyle = `rgba(52, 211, 153, ${charAlpha * 0.85})`;
            }
          }

          ctx.fillStyle = fillStyle;
          ctx.fillText(stream.chars[cIdx], stream.x, charY);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-80"
    />
  );
};
