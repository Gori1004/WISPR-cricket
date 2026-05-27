import { Link } from "@tanstack/react-router";
import wisprLogo from "../assets/wispr-logo.png";

export function CrownDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-6">
      <div className="h-px w-24 sm:w-40 bg-gold/50" />
      <svg viewBox="0 0 32 20" className="h-5 w-8 text-gold" fill="currentColor" aria-hidden>
        <path d="M2 18 L2 10 L8 14 L16 4 L24 14 L30 10 L30 18 Z" />
      </svg>
      <div className="text-[10px] tracking-[0.4em] text-gold">THE WORLD OF CRICKET</div>
      <div className="h-px w-24 sm:w-40 bg-gold/50" />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-black border-t border-gold/20 mt-16">
      <div className="mx-auto max-w-[1400px] px-6 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <img src={wisprLogo} alt="WISPR Cricket — The World of Cricket" className="h-24 w-auto" />
          <p className="mt-5 text-sm text-muted-foreground leading-relaxed">
            Built on heritage. Made for the game. Premium cricket balls crafted for clubs, academies and champions worldwide.
          </p>
        </div>
        <div>
          <h4 className="text-xs tracking-[0.3em] text-gold mb-4">EXPLORE</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/machine-stitched" className="hover:text-gold">Machine Stitched</Link></li>
            <li><Link to="/hand-stitched" className="hover:text-gold">Hand Stitched</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs tracking-[0.3em] text-gold mb-4">RANGE</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/indoor-balls" className="hover:text-gold">Indoor Balls</Link></li>
            <li><Link to="/training-balls" className="hover:text-gold">Training Balls</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs tracking-[0.3em] text-gold mb-4">CONTACT</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>hello@wisprcricket.com</li>
            <li>+44 20 0000 0000</li>
            <li>London · United Kingdom</li>
          </ul>
        </div>
      </div>
      <CrownDivider />
      <div className="text-center text-[10px] tracking-[0.3em] text-muted-foreground pb-6">
        © {new Date().getFullYear()} WISPR CRICKET — ALL RIGHTS RESERVED
      </div>
    </footer>
  );
}
