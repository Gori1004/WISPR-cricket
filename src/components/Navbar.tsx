import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { useState } from "react";

const rangeLinks = [
  { to: "/machine-stitched", label: "MACHINE STITCHED" },
  { to: "/hand-stitched", label: "HAND STITCHED" },
] as const;

const links = [
  { to: "/", label: "HOME" },
  { to: "/about", label: "ABOUT US" },
  { to: "/indoor-balls", label: "INDOOR BALLS" },
  { to: "/training-balls", label: "TRAINING BALLS" },
  { to: "/contact", label: "CONTACT US" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [rangeOpen, setRangeOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur border-b border-gold/20">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <Link to="/"><Logo compact /></Link>
        <nav className="hidden lg:flex items-center gap-7 text-[11px] tracking-[0.2em] font-medium">
          <Link to="/" className="text-foreground/90 hover:text-gold transition-colors" activeProps={{ className: "text-gold" }} activeOptions={{ exact: true }}>HOME</Link>
          <Link to="/about" className="text-foreground/90 hover:text-gold transition-colors" activeProps={{ className: "text-gold" }}>ABOUT US</Link>

          <div
            className="relative"
            onMouseEnter={() => setRangeOpen(true)}
            onMouseLeave={() => setRangeOpen(false)}
          >
            <button className="text-foreground/90 hover:text-gold transition-colors flex items-center gap-1.5">
              OUR RANGE <span className="text-gold text-[10px]">▾</span>
            </button>
            {rangeOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
                <div className="min-w-[220px] bg-black border border-gold/40 shadow-2xl">
                  {rangeLinks.map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      className="block px-5 py-3 text-foreground/90 hover:bg-gold/10 hover:text-gold border-b border-gold/10 last:border-b-0"
                      activeProps={{ className: "text-gold bg-gold/10" }}
                    >
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/indoor-balls" className="text-foreground/90 hover:text-gold transition-colors" activeProps={{ className: "text-gold" }}>INDOOR BALLS</Link>
          <Link to="/training-balls" className="text-foreground/90 hover:text-gold transition-colors" activeProps={{ className: "text-gold" }}>TRAINING BALLS</Link>
          <Link to="/contact" className="text-foreground/90 hover:text-gold transition-colors" activeProps={{ className: "text-gold" }}>CONTACT US</Link>
        </nav>
        <button
          aria-label="Menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden text-gold border border-gold/40 px-3 py-1.5 text-xs tracking-widest"
        >
          MENU
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-gold/20 bg-black px-6 py-4 flex flex-col gap-3 text-xs tracking-[0.2em]">
          {links.slice(0, 2).map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="hover:text-gold">
              {l.label}
            </Link>
          ))}
          <div className="text-gold/70 text-[10px] pt-2">OUR RANGE</div>
          {rangeLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="hover:text-gold pl-3">
              {l.label}
            </Link>
          ))}
          {links.slice(2).map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="hover:text-gold">
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
