import { Leaf, Home, ShieldCheck, Truck } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import type { TrustItem } from "@/types";

const ITEMS: (TrustItem & { icon: typeof Leaf })[] = [
  {
    id: "natural",
    title: "100% Natural",
    description: "Nothing added, nothing hidden — only pure cow's milk ghee.",
    icon: Leaf,
  },
  {
    id: "village",
    title: "Village Sourced",
    description: "Milk gathered from trusted family farms across Punjab.",
    icon: Home,
  },
  {
    id: "preservative",
    title: "No Preservatives",
    description: "Slow Bilona churning needs no shortcuts, ever.",
    icon: ShieldCheck,
  },
  {
    id: "delivery",
    title: "Nationwide Delivery",
    description: "Sealed fresh and delivered to your doorstep, anywhere.",
    icon: Truck,
  },
];

export function TrustSection() {
  return (
    <section className="bg-background py-24 md:py-28">
      <div className="container container-px">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ITEMS.map((item, i) => (
            <FadeIn key={item.id} delay={i * 0.1}>
              <div className="group h-full rounded-2xl bg-surface border border-border p-8 shadow-soft hover:shadow-gold hover:-translate-y-1.5 transition-all duration-500">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-gold/15 transition-colors duration-500">
                  <item.icon className="w-5 h-5 text-primary group-hover:text-gold transition-colors duration-500" />
                </div>
                <h3 className="text-xl mb-2 text-ink">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
