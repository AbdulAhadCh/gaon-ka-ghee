import { Star } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import type { TestimonialItem } from "@/types";

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Ayesha Malik",
    city: "Lahore",
    rating: 5,
    quote:
      "Tastes exactly like the ghee my nani used to make. My whole family noticed the difference from the first spoon.",
  },
  {
    id: "t2",
    name: "Bilal Ahmed",
    city: "Islamabad",
    rating: 5,
    quote:
      "The aroma alone tells you it's real. Ordering monthly now — worth every rupee for this quality.",
  },
  {
    id: "t3",
    name: "Sana Tariq",
    city: "Karachi",
    rating: 5,
    quote:
      "Packaging arrived spotless, sealed perfectly. The taste is rich without being heavy. Highly recommend.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container container-px">
        <FadeIn className="max-w-xl mx-auto text-center mb-16">
          <p className="eyebrow mb-4 justify-center flex">Testimonials</p>
          <h2 className="text-4xl md:text-5xl text-balance">
            Loved Across Pakistani Kitchens
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.id} delay={i * 0.12}>
              <div className="h-full rounded-2xl bg-surface border border-border p-8 shadow-soft hover:-translate-y-1.5 hover:shadow-gold transition-all duration-500">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={16}
                      className="fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-ink/85 leading-relaxed mb-7">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.city}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
