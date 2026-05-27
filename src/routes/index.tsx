import { createFileRoute } from "@tanstack/react-router";
import heroHome from "../assets/hero-home.jpg";
import wisprLogo from "../assets/wispr-logo.png";
import { GoldButton, GhostButton, PillarRow, DiamondDivider } from "../components/ui";
import { AboutSection } from "../sections/AboutSection";
import { MachineSection } from "../sections/MachineSection";
import { HandSection } from "../sections/HandSection";
import { IndoorSection } from "../sections/IndoorSection";
import { TrainingSection } from "../sections/TrainingSection";
import { ContactSection } from "../sections/ContactSection";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <section id="home" className="relative scroll-mt-20">
        <div className="relative h-[640px] md:h-[720px] overflow-hidden">
          <img src={heroHome} alt="WISPR Cricket heritage hero" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/55 to-black/40" />

          <div className="relative mx-auto max-w-[1400px] px-6 h-full flex flex-col justify-center">
            <div className="max-w-xl">
              <div className="mb-6">
                <img src={wisprLogo} alt="WISPR Cricket — The World of Cricket" className="h-32 w-auto" />
              </div>
              <h1 className="display-headline text-5xl md:text-7xl">
                <span className="block">BUILT FOR SWING.</span>
                <span className="block text-gold">POWERED BY</span>
                <span className="block text-gold">PRECISION.</span>
              </h1>
              <DiamondDivider />
              <p className="text-base text-muted-foreground max-w-md">
                Premium cricket balls designed for clubs, academies and match conditions.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <GoldButton to="/machine-stitched">SHOP MATCH BALLS</GoldButton>
                <GhostButton to="/machine-stitched">EXPLORE OUR RANGE</GhostButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PillarRow items={[
        { title: "PRECISION ENGINEERED", body: "Built for consistent performance." },
        { title: "PREMIUM QUALITY", body: "Crafted with the finest materials." },
        { title: "TRUSTED BY CHAMPIONS", body: "Used by players, coaches and academies worldwide." },
        { title: "BUILT TO PERFORM", body: "Engineered for consistency, durability and excellence." },
      ]} />


      <AboutSection />
      <MachineSection />
      <HandSection />
      <IndoorSection />
      <TrainingSection />
      <ContactSection />
    </>
  );
}
