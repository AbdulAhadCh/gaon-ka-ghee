"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/fade-in";
import type { ProductSize } from "@/types";

const PRICES: Record<ProductSize, number> = {
  "500g": 3200,
  "1000g": 5900,
  "3kg+": 3500,
};

export function Product() {
  const [size, setSize] = useState<ProductSize>("1000g");
  const [quantity, setQuantity] = useState(1);

  const total = PRICES[size] * quantity;

  return (
    <section id="product" className="bg-surface py-24 md:py-32">
      <div className="container container-px grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-background shadow-soft">
            <Image
              src="https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784150637694x351586134634534800/ChatGPT%20Image%20Jul%2016%2C%202026%2C%2002_19_23%20AM.png?_gl=1*ffnsoz*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQxMTI2ODQkbzEyMCRnMSR0MTc4NDEzOTE5NyRqMzUkbDAkaDA."
              alt="Ghar Ka Ghee premium jar"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="eyebrow mb-4">The Product</p>
          <h2 className="text-4xl md:text-5xl mb-4 text-balance">
            Ghar Ka Ghee Jar
          </h2>
          <p className="text-muted leading-relaxed max-w-md mb-8">
            Packed fresh into a leak-proof, food-grade jar. Every batch is
            small, seasonal, and traceable back to the village it came from.
          </p>

          <div className="mb-8">
            <span className="text-xs font-semibold tracking-wide uppercase text-muted mb-3 block">
              Select Size
            </span>
            <div className="flex gap-3">
              {(Object.keys(PRICES) as ProductSize[]).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`relative rounded-xl border px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    size === s
                      ? "border-gold bg-primary text-background shadow-gold"
                      : "border-border bg-surface text-ink hover:border-primary"
                  }`}
                >
                  {size === s && (
                    <Check className="w-3.5 h-3.5 absolute -top-1.5 -right-1.5 bg-gold text-ink rounded-full p-0.5" />
                  )}
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-9">
            <span className="text-xs font-semibold tracking-wide uppercase text-muted mb-3 block">
              Quantity
            </span>
            <div className="inline-flex items-center gap-5 rounded-full border border-border px-2 py-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-background transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="w-6 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="w-9 h-9 rounded-full bg-background flex items-center justify-center hover:bg-primary hover:text-background transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between max-w-sm mb-8 pb-8 border-b border-border">
            <span className="text-sm text-muted">Total</span>
            <span className="text-2xl font-display text-primary">
              Rs. {total.toLocaleString()}
            </span>
          </div>

          <Button asChild size="lg" variant="gold">
            <a href="#order">Order This Jar</a>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
