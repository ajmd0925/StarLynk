// MIT · Copyright (c) 2026 StarLynk · 本站原创
import { useEffect, useRef } from 'react';

// Small, deliberate constellations leave a quiet center for the page copy.
// Normalized coordinates keep the motif recognizable on narrow screens.
const chains = [
  [[.04, .21], [.10, .17], [.17, .23], [.21, .34], [.29, .30]],
  [[.69, .13], [.76, .18], [.82, .11], [.90, .16]],
  [[.79, .38], [.88, .43], [.93, .34], [.98, .39]],
  [[.03, .63], [.11, .58], [.16, .68], [.12, .77]],
  [[.28, .87], [.36, .81], [.43, .88], [.51, .82]],
  [[.70, .73], [.77, .80], [.87, .75], [.93, .85]],
];

export default function PageBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    const root = document.documentElement;
    let resizeFrame = 0;

    function paint() {
      const width = window.innerWidth + 48;
      const height = window.innerHeight + 48;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      const white = root.dataset.scheme === 'white';
      const ink = white ? '32,32,32' : '255,255,255';
      // Deterministic stars: scheme changes never reshuffle the sky.
      let seed = 2026;
      const random = () => {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const dot = (x, y, radius, alpha) => {
        context.fillStyle = `rgba(${ink},${alpha})`;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      };
      const count = Math.min(150, Math.max(55, Math.round(width * height / 11000)));
      for (let i = 0; i < count; i++) {
        const x = random(), y = random(), radius = .45 + random() * .8;
        const quiet = x > .28 && x < .72 && y > .27 && y < .62;
        const alpha = (.24 + random() * .48) * (quiet ? .35 : 1) * (white ? .75 : 1);
        dot(x * width, y * height, radius, alpha);
      }
      chains.forEach((chain, index) => {
        const points = chain.map(([x, y]) => [x * width, y * height]);
        context.strokeStyle = `rgba(${ink},${white ? .17 : .22})`;
        context.lineWidth = .65;
        context.beginPath();
        points.forEach(([x, y], i) => i ? context.lineTo(x, y) : context.moveTo(x, y));
        context.stroke();
        points.forEach(([x, y], i) => {
          const anchor = i === index % points.length;
          dot(x, y, anchor ? 5 : 3, white ? .025 : .04);
          dot(x, y, anchor ? 1.8 : 1.2, white ? .65 : .9);
          if (anchor) {
            context.strokeStyle = `rgba(${ink},${white ? .3 : .45})`;
            context.lineWidth = .6;
            context.beginPath();
            context.moveTo(x - 4, y); context.lineTo(x + 4, y);
            context.moveTo(x, y - 4); context.lineTo(x, y + 4);
            context.stroke();
          }
        });
      });
    }
    function resize() {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(paint);
    }
    function visibility() {
      canvas.style.animationPlayState = document.hidden ? 'paused' : 'running';
    }
    const observer = new MutationObserver(paint);
    observer.observe(root, { attributes: true, attributeFilter: ['data-scheme'] });
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', visibility);
    paint();
    visibility();
    return () => {
      cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  return <div className="page-background" aria-hidden="true"><canvas ref={canvasRef} className="starfield" /></div>;
}
