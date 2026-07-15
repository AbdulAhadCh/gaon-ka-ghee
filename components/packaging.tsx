import Image from "next/image";
import { PackageCheck, Lock, Award } from "lucide-react";
import { FadeIn } from "@/components/fade-in";

const POINTS = [
  {
    icon: Lock,
    title: "Leak-Proof Seal",
    text: "A double-locked lid keeps every drop in, however the jar travels.",
  },
  {
    icon: PackageCheck,
    title: "Food-Grade Jar",
    text: "BPA-free material, safe for long-term storage of ghee.",
  },
  {
    icon: Award,
    title: "Tamper-Evident",
    text: "A sealed cap so you know it reaches you exactly as it left the village.",
  },
];

export function Packaging() {
  return (
    <section className="bg-primary text-background py-24 md:py-32 relative overflow-hidden">
      <div className="container container-px grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <p className="eyebrow mb-4">Packaging</p>
          <h2 className="text-4xl md:text-5xl mb-6 text-balance">
            Built To Travel, Sealed To Last
          </h2>
          <p className="text-background/75 leading-relaxed max-w-md mb-10">
            From our village kitchens to your doorstep — anywhere in
            Pakistan — without losing a single drop or a trace of freshness.
          </p>

          <div className="space-y-7">
            {POINTS.map((p) => (
              <div key={p.title} className="flex gap-4">
                <div className="w-11 h-11 rounded-full bg-background/10 flex items-center justify-center shrink-0">
                  <p.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="text-lg mb-1">{p.title}</h3>
                  <p className="text-sm text-background/70 leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft">
            <Image
              src="https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784150637694x351586134634534800/ChatGPT%20Image%20Jul%2016%2C%202026%2C%2002_19_23%20AM.png?_gl=1*ffnsoz*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQxMTI2ODQkbzEyMCRnMSR0MTc4NDEzOTE5NyRqMzUkbDAkaDA."
              alt="Sealed ghee jar packaging"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
