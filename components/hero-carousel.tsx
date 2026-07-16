"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PourDivider } from "@/components/pour-divider";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const SLIDES = [
  {
    id: "jar",
    desktopImage:
      "https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784139382305x397203841963243970/ChatGPT%20Image%20Jul%2015%2C%202026%2C%2011_16_10%20PM.png?_gl=1*1rqlai*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQxMTI2ODQkbzEyMCRnMSR0MTc4NDEzOTE5NyRqMzUkbDAkaDA.",
    mobileImage:
      "https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784226888549x275840097394986800/ChatGPT%20Image%20Jul%2016%2C%202026%2C%2011_27_30%20PM.png?_gl=1*sbagru*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQyMDU5MzEkbzEyMSRnMSR0MTc4NDIyNjk1OCRqNjAkbDAkaDA.",
    eyebrow: "Small Batch. Hand Churned.",
    headline: "Pure Bilona Desi Ghee",
    subtitle: "From trusted village homes to your table.",
    cta: true,
  },
  {
    id: "process",
    desktopImage:
      "https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784139401896x650599175036716500/ChatGPT%20Image%20Jul%2015%2C%202026%2C%2011_15_33%20PM.png?_gl=1*sygk8q*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQxMTI2ODQkbzEyMCRnMSR0MTc4NDEzOTE5NyRqMzUkbDAkaDA.",
    mobileImage:
      "https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784231140896x240452333908480770/ChatGPT%20Image%20Jul%2016%2C%202026%2C%2011_23_56%20PM.png?_gl=1*sbagru*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQyMDU5MzEkbzEyMSRnMSR0MTc4NDIyNjk1OCRqNjAkbDAkaDA.",
    eyebrow: "Handcrafted Process",
    headline: "Stone-Pressed Churning for Rich Flavor",
    subtitle: "Slow, time-honored steps that preserve nutrients and aroma.",
    cta: false,
  },
  {
    id: "family",
    desktopImage:
      "http://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784139390895x792004535108110700/ChatGPT%20Image%20Jul%2015%2C%202026%2C%2011_15_39%20PM.png?_gl=1*1rqlai*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQxMTI2ODQkbzEyMCRnMSR0MTc4NDEzOTE5NyRqMzUkbDAkaDA.",
    mobileImage:
      "https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1784231168433x304943850949763500/ChatGPT%20Image%20Jul%2016%2C%202026%2C%2006_58_34%20PM.png?_gl=1*sbagru*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODQyMDU5MzEkbzEyMSRnMSR0MTc4NDIyNjk1OCRqNjAkbDAkaDA.",
    eyebrow: "Generations of Care",
    headline: "From Our Village To Your Table",
    subtitle: "Crafted by families who share time-tested recipes and trust.",
    cta: false,
  },
];

export function HeroCarousel() {
  return (
    <section id="home" className="relative h-[78vh] min-h-[820px] max-h-[820px] w-full">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5200, disableOnInteraction: false }}
        pagination={{ clickable: true, el: ".hero-pagination" }}
        loop
        className="h-full w-full"
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <Image
                src={slide.desktopImage}
                alt={slide.headline}
                fill
                priority
                quality={90}
                sizes="100vw"
                className="hidden md:block object-cover object-center"
              />
              <Image
                src={slide.mobileImage}
                alt={slide.headline}
                fill
                priority
                quality={90}
                sizes="100vw"
                className="block md:hidden object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/30 to-ink/10" />

              <div className="relative h-full container container-px flex flex-col justify-center">
                <motion.p
                  key={slide.id + "-eyebrow"}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="eyebrow text-gold-light mb-5"
                >
                  {slide.eyebrow}
                </motion.p>
                <motion.h1
                  key={slide.id + "-headline"}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="max-w-2xl text-5xl md:text-7xl text-background leading-[1.05] text-balance"
                >
                  {slide.headline}
                </motion.h1>
                <motion.p
                  key={slide.id + "-sub"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.45 }}
                  className="max-w-md mt-6 text-lg text-background/85"
                >
                  {slide.subtitle}
                </motion.p>
                {slide.cta && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-9"
                  >
                    <Button asChild variant="gold" size="lg">
                      <a href="#order">Order Now</a>
                    </Button>
                  </motion.div>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-pagination absolute bottom-28 left-1/2 -translate-x-1/2 z-10 flex gap-2" />

      <div className="absolute -bottom-1 left-0 right-0 z-10">
        <PourDivider tone="background" />
      </div>
    </section>
  );
}
