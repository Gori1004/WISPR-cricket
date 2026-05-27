import heroAbout from "../assets/hero-about.jpg";
import { SectionEyebrow, DiamondDivider } from "../components/ui";

export function AboutSection() {
  return (
    <>
      <section id="about" className="relative h-[760px] overflow-hidden scroll-mt-20">
        <img src={heroAbout} alt="The world of cricket" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/30" />
        <div className="relative mx-auto max-w-[1400px] px-6 h-full grid lg:grid-cols-2 gap-10 items-center">
          <div className="max-w-xl">
            <SectionEyebrow>ABOUT US</SectionEyebrow>
            <h1 className="display-headline text-5xl md:text-7xl">
              <span className="block">THE WORLD</span>
              <span className="block text-gold">OF CRICKET</span>
            </h1>
            <DiamondDivider />
            <p className="text-muted-foreground max-w-md mb-8">
              WISPR Cricket is built from a passion for craftsmanship and performance. We create premium quality cricket balls for clubs, academies and players around the world.
            </p>
            <h2 className="text-gold text-sm tracking-[0.25em] font-semibold mb-4">BUILT FOR PLAYERS. NOT MARGINS.</h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed max-w-md">
              <p>At WISPR Cricket, we believe a cricket ball is more than leather and thread — it's a promise. A promise of consistency, durability, and performance when it matters most.</p>
              <p>From traditional craftsmanship to modern innovation, every WISPR ball is designed to elevate your game. We don't just make cricket balls — we build trust, ball by ball.</p>
              <p>Each ball is meticulously hand stitched using the finest English leather and Portuguese cork cores, crafted to perfection by skilled artisans and advanced techniques.</p>
              <p>From club cricket to international arenas, our range of hand stitched, machine stitched and specialty balls are built to meet every level of the game.</p>
              <p>This is our heritage. This is our promise.</p>
            </div>
            <h3 className="mt-8 text-gold text-sm tracking-[0.25em] font-semibold">BUILT ON HERITAGE. MADE FOR THE GAME.</h3>
          </div>
        </div>
      </section>
    </>
  );
}
