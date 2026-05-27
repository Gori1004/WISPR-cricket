import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function GoldButton({ to, children, href }: { to?: string; href?: string; children: ReactNode }) {
  const cls = "inline-flex items-center gap-3 bg-gold text-black px-6 py-3 text-[11px] tracking-[0.25em] font-semibold hover:bg-gold-soft transition-colors";
  if (to) return <Link to={to} className={cls}>{children} <span>→</span></Link>;
  return <a href={href ?? "#"} className={cls}>{children} <span>→</span></a>;
}

export function GhostButton({ to, children, href }: { to?: string; href?: string; children: ReactNode }) {
  const cls = "inline-flex items-center gap-3 border border-gold text-foreground px-6 py-3 text-[11px] tracking-[0.25em] font-semibold hover:bg-gold/10 transition-colors";
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <a href={href ?? "#"} className={cls}>{children}</a>;
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="text-[11px] tracking-[0.35em] text-gold mb-3 flex items-center gap-3">
      <span className="h-px w-8 bg-gold/60" />
      {children}
    </div>
  );
}

export function DiamondDivider() {
  return (
    <div className="flex items-center gap-3 my-5">
      <span className="h-px w-12 bg-gold/60" />
      <span className="text-gold rotate-45 inline-block h-1.5 w-1.5 bg-gold" />
      <span className="h-px w-12 bg-gold/60" />
    </div>
  );
}

export function PillarRow({ items }: { items: { title: string; body: string }[] }) {
  return (
    <div className="bg-black border-y border-gold/20">
      <div className="mx-auto max-w-[1400px] px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {items.map((it, i) => (
          <div key={i} className={"text-center px-4 " + (i > 0 ? "md:border-l md:border-gold/20" : "")}>
            <div className="text-xs tracking-[0.25em] text-foreground font-semibold">{it.title}</div>
            <div className="mx-auto my-3 h-px w-8 bg-gold/60" />
            <p className="text-sm text-muted-foreground leading-relaxed">{it.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CrownStrip() {
  return (
    <div className="bg-black border-t border-gold/20">
      <div className="mx-auto max-w-[1400px] flex items-center justify-center gap-4 px-6 py-5">
        <span className="h-px flex-1 bg-gold/40" />
        <svg viewBox="0 0 32 20" className="h-5 w-8 text-gold" fill="currentColor" aria-hidden>
          <path d="M2 18 L2 10 L8 14 L16 4 L24 14 L30 10 L30 18 Z" />
        </svg>
        <span className="text-[10px] tracking-[0.4em] text-gold">THE WORLD OF CRICKET</span>
        <span className="h-px flex-1 bg-gold/40" />
      </div>
    </div>
  );
}
