import Link from 'next/link';
import { FiArrowUpRight, FiSliders } from 'react-icons/fi';

export default function ToolsLink() {
  return (
    <Link
      href="/blog/tools"
      className="group flex items-center gap-4 border border-[#493021] bg-gradient-to-r from-[#20150f] to-surface p-5 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-6 sm:p-6"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-accent/30 text-accent">
        <FiSliders className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-accent">Interaktive Tools</span>
        <span className="mt-1 block text-lg font-medium leading-tight tracking-tight text-fg">Rechnen, bevor du entscheidest.</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">RAM, Spielerzahl, Lifetime und Heimserver-Kosten planen.</span>
      </span>
      <FiArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0 text-accent transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
    </Link>
  );
}
