import { Flame, Sparkles, Sprout, HeartPulse, Timer } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import type { BenefitItem } from "@/types";

const BENEFITS: (BenefitItem & { icon: typeof Flame })[] = [
  {
    id: "fats",
    title: "Healthy Fats",
    description: "Rich in essential fatty acids that support daily energy.",
    icon: Flame,
  },
  {
    id: "aroma",
    title: "Rich Aroma",
    description: "The unmistakable nutty aroma of slow, traditional churning.",
    icon: Sparkles,
  },
  {
    id: "nutrition",
    title: "Natural Nutrition",
    description: "Packed with vitamins A, D, E and K in their purest form.",
    icon: Sprout,
  },
  {
    id: "digestion",
    title: "Easy Digestion",
    description: "Gentle on the stomach — a staple even for sensitive diets.",
    icon: HeartPulse,
  },
  {
    id: "method",
    title: "Traditional Method",
    description: "Made exactly as it was a hundred years ago, unhurried.",
    icon: Timer,
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="bg-background py-24 md:py-32">
      <div className="container container-px">
        <FadeIn className="max-w-xl mx-auto text-center mb-16">
          <p className="eyebrow mb-4 justify-center flex">Why Gaon Ka Ghee</p>
          <h2 className="text-4xl md:text-5xl text-balance">
            Goodness In Every Golden Spoon
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {BENEFITS.map((b, i) => (
            <FadeIn key={b.id} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-surface p-7 text-center hover:border-gold transition-colors duration-500">
                <div className="mx-auto w-14 h-14 rounded-full bg-primary flex items-center justify-center mb-5">
                  <b.icon className="w-6 h-6 text-background" />
                </div>
                <h3 className="text-lg mb-2 text-ink">{b.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {b.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
