import heroTraining from "../assets/hero-training.jpg";
import ballT1 from "../assets/ball-training-1.png";
import ballT2 from "../assets/ball-training-2.png";
import ballT3 from "../assets/ball-training-3.png";
import ballT4 from "../assets/ball-training-4.png";
import ballT5 from "../assets/ball-training-5.png";
import ballT6 from "../assets/ball-training-6.png";
import { SectionEyebrow, DiamondDivider } from "../components/ui";

const products = [
  { name: "HEAVY WEIGHT", tag: "TRAINING BALLS", desc: "Extra weight for strength, stamina & skill development.", features: ["170g, 190g & 220g options", "Builds power & endurance", "Improves bowling strength", "Durable & long lasting"], img: ballT1 },
  { name: "DUAL COLOUR", tag: "COACHING BALL", desc: "Ideal for bowling practice & seam awareness.", features: ["Half red, half white", "Improves swing & seam", "Enhances visibility", "Perfect for practice"], img: ballT2 },
  { name: "MULTI PURPOSE", tag: "TRAINING BALL", desc: "All-rounder ball for various training drills.", features: ["Great for catching & fielding", "Consistent shape & bounce", "Long lasting performance", "Ideal for clubs & academies"], img: ballT3 },
  { name: "YORKER SPECIAL", tag: "TRAINING BALL", desc: "Designed for perfect yorkers & accuracy.", features: ["Harder core for stability", "Low bounce consistency", "Ideal for advanced bowlers", "Tournament grade quality"], img: ballT4 },
  { name: "SPIN PRACTICE", tag: "TRAINING BALL", desc: "Perfect for spin bowling practice & control.", features: ["Rougher surface grip", "Enhances spin & bite", "Consistent weight", "Ideal for nets & drills"], img: ballT5 },
  { name: "MATCH SIMULATION", tag: "TRAINING BALL", desc: "Replicates match conditions for real game practice.", features: ["Match-like bounce", "Premium leather quality", "Long lasting & durable", "Ideal for all formats"], img: ballT6 },
];

export function TrainingSection() {
  return (
    <>
      <section id="training-balls" className="relative h-[520px] overflow-hidden scroll-mt-20">
        <img src={heroTraining} alt="Training balls" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/40" />
        <div className="relative mx-auto max-w-[1400px] px-6 h-full flex items-center">
          <div className="max-w-xl">
            <SectionEyebrow>TRAINING BALLS</SectionEyebrow>
            <h1 className="display-headline text-5xl md:text-7xl">
              <span className="block">BUILT TO TRAIN.</span>
              <span className="block text-gold">MADE TO IMPROVE.</span>
            </h1>
            <DiamondDivider />
            <p className="text-muted-foreground max-w-md">
              Wispr Sports training balls are engineered for serious practice. Extra weight options, multi-purpose designs and durable construction to build strength, refine technique and elevate every session.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article key={p.name} className="bg-[#1a1209] border border-gold/30 p-6 flex gap-5">
                <div className="w-32 h-32 flex-shrink-0 flex items-center justify-center">
                  <img src={p.img} alt={p.name} className="max-h-full object-contain" loading="lazy" />
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg leading-tight">{p.name}</h3>
                  <div className="text-[10px] tracking-[0.3em] text-gold mt-1">{p.tag}</div>
                  <p className="mt-2 text-xs text-muted-foreground">{p.desc}</p>
                  <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
                    {p.features.map((f) => (<li key={f} className="flex gap-2"><span className="text-gold">•</span>{f}</li>))}
                  </ul>
                  <button className="mt-4 inline-flex border border-gold text-gold text-[10px] tracking-[0.3em] px-4 py-1.5 hover:bg-gold/10">VIEW DETAILS →</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
