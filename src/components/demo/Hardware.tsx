'use client';
import { useEffect, useState, useRef } from 'react';
import { FiServer, FiShare2, FiMousePointer } from 'react-icons/fi';
import NetworkDiagram from './NetworkDiagram';
const servers = [
  [
    'Firewall',
    'Identität & Sicherheit',
    'Zugriffe absichern und Berechtigungen verwalten.',
    'Entra ID · MFA · Active Directory',
  ],
  ['Switch', 'Netzwerke', 'Arbeitsplätze und Server zuverlässig verbinden.', 'Switching · Netzwerkbetrieb'],
  [
    'Hyper-V',
    'Virtualisierung',
    'Virtuelle Maschinen für Windows und Linux betreiben.',
    'Hyper-V · Windows Server · Linux',
  ],
  [
    'Docker',
    'Container & Entwicklung',
    'Webanwendungen entwickeln und als Container bereitstellen.',
    'Docker · Next.js · TypeScript',
  ],
  [
    'Storage',
    'Backup & Recovery',
    'Daten sichern und die Wiederherstellung planen.',
    'Backups · Recovery · Microsoft 365',
  ],
];
export default function Hardware() {
  const [net, setNet] = useState(false),
    [active, pick] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const chosen = useRef(false);
  useEffect(() => {
    const el = stage.current!;
    let frame = 0;
    function update() {
      frame = 0;
      if (chosen.current || el.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const y = el.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (innerHeight * 0.28 - y) / (innerHeight * 0.52)));
      if (scrollY > 5) pick(Math.min(4, Math.floor(t * 5)));
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) window.addEventListener('scroll', scroll, { passive: true });
      else window.removeEventListener('scroll', scroll);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', scroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    const el = stage.current!;
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover:hover) and (pointer:fine)');
    function move(e: PointerEvent) {
      if (!motion.matches || e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--dx', ((e.clientX - r.left) / r.width - 0.5) * 18 + 'deg');
      el.style.setProperty('--dy', (0.5 - (e.clientY - r.top) / r.height) * 10 + 'deg');
    }
    function reset() {
      el.style.removeProperty('--dx');
      el.style.removeProperty('--dy');
    }
    const io = new IntersectionObserver(([e]) => el.classList.toggle('visibleRack', e.isIntersecting));
    io.observe(el);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    return () => {
      io.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', reset);
    };
  }, []);
  const s = servers[active];
  return (
    <div className="hardware" id="hardware">
      <div className="modes">
        {['Serverrack', 'Netzwerk'].map((m, i) => (
          <button key={m} aria-pressed={net === !!i} onClick={() => setNet(!!i)}>
            {i ? <FiShare2 /> : <FiServer />}
            {m}
          </button>
        ))}
      </div>
      <div ref={stage} className="stage" hidden={net} data-network-diagram={net ? undefined : ''}>
        <div className="cabinet">
          <div className="lid" />
          <div className="flank">
            <span>
              AS<span style={{ color: '#ff6a2b' }}>.</span>
            </span>
          </div>
          <div className="rim">
            <span>AS / 01</span>
            <span>19″ &nbsp; • &nbsp; AC</span>
          </div>
          {servers.map(([label], i) => (
            <button
              key={label}
              aria-pressed={i === active}
              onClick={() => {
                chosen.current = true;
                pick(i);
              }}
              className={'blade b' + i}
            >
              <span className="drawer">
                <span className="deck" />
                <span className="wall" />
                <span className="face">
                  <i />
                  <b>{label}</b>
                  <span className="slots" aria-hidden>
                    {Array.from({ length: [4, 12, 2, 6, 8][i] }, (_, k) => (
                      <em key={k} />
                    ))}
                  </span>
                  <span className="lights">
                    <u style={{ animationDelay: -i * 0.37 + 's' }} />
                    <u />
                  </span>
                  <i />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {net ? (
        <NetworkDiagram />
      ) : (
        <>
          <div className="hint">
            <FiMousePointer /> Modul auswählen
          </div>
          <div className="readout" aria-live="polite">
            <div className="font-mono text-accent text-xs">0{active + 1} / 05</div>
            <div>
              <h2 className="text-xl">{s[1]}</h2>
              <p className="text-sm text-muted my-1">{s[2]}</p>
              <p className="text-xs font-mono text-muted">{s[3]}</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
