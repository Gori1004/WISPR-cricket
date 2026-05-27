import heroIndoor from "../assets/hero-indoor.jpg";
import ballIndoorPro from "../assets/ball-indoor-pro.png";
import ballIndoorClub from "../assets/ball-indoor-club.png";
import { SectionEyebrow, DiamondDivider, GhostButton, PillarRow } from "../components/ui";

const products = [
  { name: "INDOOR PRO", img: ballIndoorPro, tag: "PREMIUM INDOOR MATCH BALL", features: ["Controlled bounce", "Match-level consistency", "Premium finish", "Built for serious play"] },
  { name: "INDOOR CLUB", img: ballIndoorClub, tag: "DURABLE TRAINING INDOOR BALL", features: ["Reliable bounce", "Durable construction", "Everyday indoor use", "Long-lasting build"] },
];

export function IndoorSection() {
  return (
    <>
      <section id="indoor-balls" className="relative h-[560px] overflow-hidden scroll-mt-20">
        <img src={heroIndoor} alt="Indoor cricket" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/55 to-black/30" />
        <div className="relative mx-auto max-w-[1400px] px-6 h-full flex items-center">
          <div className="max-w-xl">
            <SectionEyebrow>INDOOR BALLS</SectionEyebrow>
            <h1 className="display-headline text-5xl md:text-7xl">
              <span className="block">BUILT FOR INDOORS.</span>
              <span className="block text-gold">ENGINEERED TO PERFORM.</span>
            </h1>
            <DiamondDivider />
            <p className="text-muted-foreground max-w-md mb-6">
              Precision indoor balls crafted for controlled bounce, consistency and match performance.
            </p>
            <GhostButton to="/indoor-balls">EXPLORE INDOOR BALLS</GhostButton>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="text-center mb-12 text-gold tracking-[0.35em] text-sm">◆ OUR INDOOR BALLS ◆</div>
          <div className="grid gap-6 md:grid-cols-2">
            {products.map((p) => {
              const accent = p.name.split(" ")[1];
              return (
                <article key={p.name} className="relative bg-gradient-to-br from-[#0f0a05] to-[#1a1209] border border-gold/40 p-8 flex gap-6 items-center">
                  <span className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-gold" />
                  <span className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-gold" />
                  <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-gold" />
                  <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-gold" />
                  <div className="w-44 h-44 flex-shrink-0 flex items-center justify-center">
                    <img src={p.img} alt={p.name} className="max-h-full object-contain drop-shadow-[0_8px_20px_rgba(0,0,0,0.6)]" loading="lazy" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-3xl tracking-wide"><span className="text-foreground">INDOOR </span><span className="text-gold">{accent}</span></h3>
                    <div className="text-[11px] tracking-[0.3em] text-muted-foreground mt-2">{p.tag}</div>
                    <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                      {p.features.map((f) => (<li key={f} className="flex gap-2"><span className="text-gold">•</span>{f}</li>))}
                    </ul>
                    <button className="mt-6 inline-flex items-center gap-2 border border-gold text-gold text-[11px] tracking-[0.3em] px-6 py-2.5 hover:bg-gold/10 transition-colors">VIEW DETAILS <span>→</span></button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <PillarRow items={[
        { title: "PREMIUM MATERIALS", body: "Finest leather and quality cork cores for superior performance." },
        { title: "EXPERT CRAFTSMANSHIP", body: "Skilled hands. Traditional techniques passed down through generations." },
        { title: "TESTED FOR PERFORMANCE", body: "Rigorous quality testing for consistency, durability and match-winning performance." },
        { title: "BUILT ON HERITAGE", body: "Inspired by tradition. Driven by innovation. Trusted by champions." },
      ]} />
    </>
  );
}
