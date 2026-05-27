import heroHand from "../assets/hero-hand.jpg";
import ballTestMatch from "../assets/ball-test-match.png";
import ballCounty from "../assets/ball-county.png";
import ballLeague from "../assets/ball-league.png";
import ballClassic from "../assets/ball-classic.png";
import { SectionEyebrow, DiamondDivider, GhostButton, PillarRow } from "../components/ui";

const ballImages: Record<string, string> = {
  "TEST MATCH": ballTestMatch,
  "COUNTY": ballCounty,
  "LEAGUE": ballLeague,
  "CLASSIC": ballClassic,
};

const products = [
  { name: "TEST MATCH", grade: "PREMIUM GRADE",
    pill: "bg-[#5c1f1a] border-[#8b3a2a] text-[#f5e4b8]",
    btn: "bg-[#5c1f1a] border-[#8b3a2a] hover:bg-[#7a2a22]",
    stamp: "BUILT ON MERIT", tagline: "MADE FOR THE GAME",
    features: ["Premium English leather", "Hand stitched seam", "Maximum shape consistency", "Exceptional durability", "Built for long-format cricket"],
    note: "Our highest-grade hand stitched ball. Designed for the toughest Test cricket." },
  { name: "COUNTY", grade: "COUNTY GRADE",
    pill: "bg-[#1e2d4a] border-[#3a5380] text-[#f5e4b8]",
    btn: "bg-[#0d1424] border-[#1e2d4a] hover:bg-[#162038]",
    stamp: "HAND STITCHED", tagline: "BUILT ON QUALITY",
    features: ["Premium quality leather", "Hand stitched seam", "Consistent performance", "Durable construction", "Ideal for first-class cricket"],
    note: "Trusted by professionals and first-class cricketers across the country." },
  { name: "LEAGUE", grade: "LEAGUE GRADE",
    pill: "bg-[#1f3d28] border-[#3a6b48] text-[#f5e4b8]",
    btn: "bg-[#0f2418] border-[#1f3d28] hover:bg-[#173322]",
    stamp: "HAND STITCHED", tagline: "MADE FOR PERFORMANCE",
    features: ["Quality leather", "Hand stitched seam", "Good shape retention", "Reliable performance", "Ideal for league cricket"],
    note: "Built for competitive cricket. Consistency and control, game after game." },
  { name: "CLASSIC", grade: "CLASSIC GRADE",
    pill: "bg-[#3a3530] border-[#5c544a] text-[#f5e4b8]",
    btn: "bg-[#1f1c18] border-[#3a3530] hover:bg-[#2a2622]",
    stamp: "HAND STITCHED", tagline: "PERFECTION IN EVERY STITCH",
    features: ["Durable leather", "Hand stitched seam", "Good durability", "Consistent bounce", "Ideal for training & club cricket"],
    note: "Traditional hand stitched quality for everyday cricket." },
];

export function HandSection() {
  return (
    <>
      <section id="hand-stitched" className="relative h-[600px] overflow-hidden scroll-mt-20">
        <img src={heroHand} alt="Hand stitched" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/30" />
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-[#5c2a0a] border border-gold text-gold text-[10px] tracking-[0.3em] px-5 py-2">HAND STITCHED</div>

        <div className="relative mx-auto max-w-[1400px] px-6 h-full flex items-center">
          <div className="max-w-xl">
            <SectionEyebrow>OUR RANGE | HAND STITCHED</SectionEyebrow>
            <h1 className="display-headline text-5xl md:text-7xl">
              <span className="block">HAND STITCHED.</span>
              <span className="block text-gold">BUILT BY HAND.</span>
              <span className="block">PERFORMED WITH PRIDE.</span>
            </h1>
            <DiamondDivider />
            <p className="text-muted-foreground max-w-md mb-6">
              Each ball is meticulously hand stitched by skilled craftsmen using traditional techniques, delivering unmatched feel, exceptional durability and ultimate performance for every champion.
            </p>
            <GhostButton to="/hand-stitched">DISCOVER HAND STITCHED RANGE</GhostButton>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="text-center mb-12 text-gold tracking-[0.35em] text-sm">◆ OUR HAND STITCHED RANGE ◆</div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <article
                key={p.name}
                className="relative text-[#2a1a0a] p-6 flex flex-col"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at center, #f5ead0 0%, #e8d9b3 100%)",
                  boxShadow:
                    "inset 0 0 0 1px rgba(180,140,70,0.5), inset 0 0 0 6px #f5ead0, inset 0 0 0 7px rgba(180,140,70,0.35)",
                }}
              >
                <span className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-[#b48c46]" />
                <span className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[#b48c46]" />
                <span className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-[#b48c46]" />
                <span className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2 border-[#b48c46]" />

                {/* Title centered at top */}
                <div className="text-center mt-1 mb-4">
                  <h3 className="font-serif text-2xl tracking-wide text-[#2a1a0a]">{p.name}</h3>
                  <div className="text-[11px] tracking-[0.35em] text-[#6b4a2a] mt-1">4 PIECE</div>
                </div>

                {/* Ball + features row */}
                <div className="flex gap-4 items-start flex-1">
                  <div className="relative w-[42%] aspect-square flex-shrink-0 flex items-center justify-center">
                    <img src={ballImages[p.name]} alt={p.name} className="max-h-full object-contain drop-shadow-2xl" loading="lazy" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className={`inline-block px-3 py-1 border text-[10px] tracking-[0.2em] ${p.pill} mb-3`}>
                      {p.grade}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#3a2616]">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <span className="text-[#b48c46]">•</span>{f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="mt-5 mb-4 text-xs italic text-[#5c4528] text-center leading-relaxed px-1">{p.note}</p>

                <button className={`w-full border text-[#f5e4b8] text-[11px] tracking-[0.3em] py-3 transition ${p.btn}`}>
                  VIEW DETAILS →
                </button>
              </article>
            ))}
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
