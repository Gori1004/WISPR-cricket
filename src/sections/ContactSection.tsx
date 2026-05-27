import { useState } from "react";
import heroContact from "../assets/hero-contact.jpg";
import { SectionEyebrow, DiamondDivider } from "../components/ui";

export function ContactSection() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section id="contact" className="relative h-[460px] overflow-hidden scroll-mt-20">
        <img src={heroContact} alt="Contact us" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/30" />
        <div className="relative mx-auto max-w-[1400px] px-6 h-full flex items-center">
          <div className="max-w-xl">
            <SectionEyebrow>CONTACT US</SectionEyebrow>
            <h1 className="display-headline text-5xl md:text-7xl">
              <span className="block">WE'RE HERE</span>
              <span className="block">TO HELP.</span>
              <span className="block text-gold">LET'S CONNECT.</span>
            </h1>
            <DiamondDivider />
            <p className="text-muted-foreground max-w-md">
              Have a question, need advice or looking for bulk orders? Get in touch with our team — we're here to support your game.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-[1400px] px-6">
          <div className="border border-gold/30 p-8 md:p-10 grid lg:grid-cols-3 gap-10">
            <form className="lg:col-span-2" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <h2 className="flex items-center gap-3 text-gold text-sm tracking-[0.3em] mb-6">
                <span className="inline-flex h-9 w-9 rounded-full border border-gold items-center justify-center">✉</span>
                SEND US A MESSAGE
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <input required placeholder="Your Name" className="bg-transparent border border-gold/40 px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-gold outline-none" />
                <input required type="email" placeholder="Your Email" className="bg-transparent border border-gold/40 px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-gold outline-none" />
                <input required placeholder="Subject" className="sm:col-span-2 bg-transparent border border-gold/40 px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-gold outline-none" />
                <textarea required placeholder="Your Message" rows={5} className="sm:col-span-2 bg-transparent border border-gold/40 px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-gold outline-none resize-none" />
              </div>
              <button className="mt-5 inline-flex items-center gap-3 bg-gold text-black px-6 py-3 text-[11px] tracking-[0.3em] font-semibold hover:bg-gold-soft">
                {sent ? "MESSAGE SENT ✓" : "SEND MESSAGE →"}
              </button>
            </form>

            <div className="space-y-8 lg:border-l lg:border-gold/30 lg:pl-10">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex h-9 w-9 rounded-full border border-gold items-center justify-center text-gold">☎</span>
                  <h3 className="text-gold tracking-[0.25em] text-sm">TALK TO US</h3>
                </div>
                <p className="text-sm text-muted-foreground">Have a question or need help? We're just a message away.</p>
              </div>
              <div className="h-px bg-gold/30" />
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="inline-flex h-9 w-9 rounded-full border border-gold items-center justify-center text-gold">⏱</span>
                  <h3 className="text-gold tracking-[0.25em] text-sm">RESPONSE TIME</h3>
                </div>
                <p className="text-sm text-muted-foreground">We aim to respond within 24 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
