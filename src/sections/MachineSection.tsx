import heroMachine from "../assets/hero-machine.jpg";
import ballSignature from "../assets/ball-signature.png";
import ballHeritage from "../assets/ball-heritage.png";
import ballClub from "../assets/ball-club.png";
import ballEdge from "../assets/ball-edge.png";
import ballStrike from "../assets/ball-strike.png";
import { SectionEyebrow, DiamondDivider, GhostButton } from "../components/ui";

const products = [
  { name: "SIGNATURE", piece: "4 PIECE", grade: "MATCH GRADE", stars: 5, img: ballSignature,
    features: ["Premium English leather", "High seam retention", "Maximum shape consistency", "Built for long-format cricket"],
    colors: "Red · White · Pink" },
  { name: "HERITAGE", piece: "4 PIECE", grade: "COMPETITION GRADE", stars: 4, img: ballHeritage,
    features: ["Portuguese cork core", "English leather construction", "Strong seam retention", "Consistent performance", "Ideal for league cricket"],
    colors: "Red · White · Pink" },
  { name: "CLUB", piece: "2 PIECE", grade: "CLUB GRADE", stars: 5, img: ballClub,
    features: ["English leather", "Balanced performance", "Reliable durability", "Ideal for club matches"],
    colors: "Red · White · Pink" },
  { name: "EDGE", piece: "4 PIECE", grade: "LEAGUE GRADE", stars: 4, img: ballEdge,
    features: ["Chrome leather", "Durable construction", "Consistent bounce", "Ideal for league cricket"],
    colors: "Red · White · Pink · Orange" },
  { name: "STRIKE", piece: "2 PIECE", grade: "PARK GRADE", stars: 5, img: ballStrike,
    features: ["Chrome leather", "Built for nets & training", "Durable & long-lasting", "Ideal for school & park cricket"],
    colors: "Red · White · Pink · Orange" },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex justify-center gap-0.5 text-[#b48c46] text-sm mt-2">
      {Array.from({ length: 5 }).map((_, i) => (<span key={i}>{i < n ? "★" : "☆"}</span>))}
    </div>
  );
}

export function MachineSection() {
  return (
    <>
      <section id="machine-stitched" className="relative h-[600px] overflow-hidden scroll-mt-20">
        <img src={heroMachine} alt="Machine stitched cricket" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/40" />
        <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-black border border-gold text-gold text-[10px] tracking-[0.3em] px-5 py-2">MACHINE STITCHED</div>
        <div className="relative mx-auto max-w-[1400px] px-6 h-full flex items-center">
          <div className="max-w-lg">
            <SectionEyebrow>OUR RANGE | MACHINE STITCHED</SectionEyebrow>
            <h1 className="display-headline text-5xl md:text-7xl">
              <span className="block">BUILT FOR EVERY FORMAT.</span>
              <span className="block text-gold">MADE TO PERFORM.</span>
            </h1>
            <DiamondDivider />
            <p className="text-muted-foreground max-w-md mb-6">
              From traditional formats to modern whites, discover our complete range of premium cricket balls, crafted for performance at every level.
            </p>
            <GhostButton to="/machine-stitched">EXPLORE OUR RANGE</GhostButton>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="text-center mb-12 text-gold tracking-[0.35em] text-sm">◆ OUR MACHINE STITCHED BALLS ◆</div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {products.map((p) => {
              return (
                <article
                  key={p.name}
                  className="relative text-[#2a1a0a] p-5 pt-6 flex flex-col"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse at center, #f5ead0 0%, #e8d9b3 100%)",
                    boxShadow:
                      "inset 0 0 0 1px rgba(180,140,70,0.5), inset 0 0 0 6px #f5ead0, inset 0 0 0 7px rgba(180,140,70,0.35)",
                  }}
                >
                  {/* ornate corners */}
                  <span className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-[#b48c46]" />
                  <span className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-[#b48c46]" />
                  <span className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-[#b48c46]" />
                  <span className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2 border-[#b48c46]" />

                  {/* ball image (stamp baked in) */}
                  <div className="relative aspect-square flex items-center justify-center mt-1 mb-3">
                    <img src={p.img} alt={p.name} className="max-h-full object-contain drop-shadow-2xl" loading="lazy" />
                  </div>


                  {/* title block */}
                  <div className="text-center">
                    <h3 className="font-serif text-xl tracking-wide text-[#2a1a0a]">{p.name}</h3>
                    <div className="text-[10px] tracking-[0.35em] text-[#6b4a2a] mt-1">— {p.piece} —</div>
                    <div className="inline-block mt-3 px-3 py-1 bg-[#3a1f12] border border-[#5c3520] text-[10px] tracking-[0.25em] text-[#e8c07a]">
                      {p.grade}
                    </div>
                    <Stars n={p.stars} />
                  </div>

                  {/* features */}
                  <ul className="mt-4 space-y-1.5 text-xs text-[#3a2616]">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2"><span className="text-[#b48c46]">•</span>{f}</li>
                    ))}
                  </ul>

                  {/* available in */}
                  <div className="mt-5 pt-4 border-t border-[#b48c46]/40 text-center">
                    <div className="text-[10px] tracking-[0.3em] text-[#6b4a2a] mb-1">AVAILABLE IN</div>
                    <div className="text-xs text-[#3a2616]">{p.colors}</div>
                  </div>

                  <button className="mt-4 w-full border border-[#b48c46] text-[#2a1a0a] text-[10px] tracking-[0.3em] py-2.5 hover:bg-[#b48c46]/15 transition">
                    VIEW DETAILS →
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
