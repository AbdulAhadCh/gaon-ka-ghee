import Image from "next/image";
import { FadeIn } from "@/components/fade-in";

const STEPS = [
  {
    title: "Fresh Milk, Gathered At Dawn",
    text: "Every morning, milk is collected from grass-fed cows on trusted village farms.",
  },
  {
    title: "Curdled & Churned By Hand",
    text: "Milk is set into curd, then hand-churned in a clay pot using the Bilona method.",
  },
  {
    title: "Simmered Slow, Over Fire",
    text: "The extracted butter is simmered gently until the golden ghee separates naturally.",
  },
  {
    title: "Sealed Fresh For You",
    text: "Strained, cooled and sealed the same day — no shortcuts, no additives.",
  },
];

export function OurStory() {
  return (
    <section id="our-story" className="bg-surface py-24 md:py-32">
      <div className="container container-px grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft">
            <Image
              src="https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784142925418x532145697216863700/ChatGPT%20Image%20Jul%2016%2C%202026%2C%2012_15_08%20AM.png?_gl=1*6t4ngj*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQxMTI2ODQkbzEyMCRnMSR0MTc4NDEzOTE5NyRqMzUkbDAkaDA."
              alt="Village woman preparing Bilona ghee in a clay pot"
              fill
              sizes=" 100vw, 50vw"
              className="object-center "
            />
          </div>
        </FadeIn>

        <div>
          <FadeIn>
            <p className="eyebrow mb-4">Our Story</p>
            <h2 className="text-4xl md:text-5xl leading-tight mb-6 text-balance">
              The Traditional Bilona Process
            </h2>
            <p className="text-muted leading-relaxed max-w-lg mb-12">
              Ghar Ka Ghee began with a simple belief — that ghee should taste
              the way it did in our grandmothers&apos; kitchens. No factories,
              no machines. Just patient hands, clay pots, and time.
            </p>
          </FadeIn>

          <div className="relative pl-8 border-l border-border space-y-10">
            {STEPS.map((step, i) => (
              <FadeIn key={step.title} delay={i * 0.12}>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 w-3 h-3 rounded-full bg-gold ring-4 ring-surface" />
                  <h3 className="text-lg text-ink mb-1.5 font-display">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed max-w-md">
                    {step.text}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
