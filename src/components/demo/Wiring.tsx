'use client';
import { useEffect, useRef } from 'react';
export function Wiring() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = ref.current!,
      main = document.getElementById('main-content')!;
    let frame = 0;
    function draw() {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const pct = Math.min(1, Math.max(0, scrollY / Math.max(1, max)));
      rail.style.setProperty('--pos', pct * 100 + '%');
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const ro = new ResizeObserver(() => {
      rail.replaceChildren();
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      main.querySelectorAll(':scope>section').forEach((s) => {
        const dot = document.createElement('i');
        dot.style.top = Math.min(100, Math.max(0, (((s as HTMLElement).offsetTop - 75) / max) * 100)) + '%';
        rail.appendChild(dot);
      });
      schedule();
    });
    ro.observe(main);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener('scroll', schedule);
    };
  }, []);
  return <div ref={ref} className="wireAS" aria-hidden />;
}
