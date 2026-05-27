export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="currentColor" aria-hidden>
      <path d="M4 44 L20 8 L26 22 L32 4 L38 22 L44 8 L60 44 Z" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3 text-gold">
      {!compact && <LogoMark className="h-8 w-10" />}
      <div className="leading-none">
        <div className="font-serif text-xl tracking-[0.2em] text-foreground">
          WISPR <span className="text-gold">CRICKET</span>
        </div>
        {!compact && (
          <div className="mt-1 text-[10px] tracking-[0.35em] text-muted-foreground">
            THE WORLD OF CRICKET
          </div>
        )}
      </div>
    </div>
  );
}
