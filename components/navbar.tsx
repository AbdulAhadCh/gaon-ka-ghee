"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#our-story" },
  { label: "Benefits", href: "#benefits" },
  { label: "Product", href: "#product" },
  { label: "Order", href: "#order" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-surface/90 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-6"
      )}
    >
      <nav className="container container-px flex items-center justify-between">
        <a href="#home" className="flex items-center">
          <Image
            src="https://3c8b656c04534de989b256d257dcaf2c.cdn.bubble.io/f1783976845041x638645620243378200/ChatGPT%20Image%20Jul%2014%2C%202026%2C%2002_07_04%20AM.png?_gl=1*sckowr*_gcl_au*MTYwNjgyMTMuMTc4MDQ0MTE0NA..*_ga*NzA3MzA2NTY5LjE3Njc3MzgzMDQ.*_ga_BFPVR2DEE2*czE3ODM5NjY0MjckbzExOCRnMSR0MTc4Mzk3NTI0OSRqNTEkbDAkaDA."
            alt="Gaon Ka Ghee"
            width={180}
            height={180}
            priority
            className="h-20 w-auto md:h-24"
          />
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {LINKS.map((link) => (
            <li key={link.href}><a href={link.href}
                className="text-sm font-medium text-ink/80 hover:text-primary transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-0 after:bg-gold after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button asChild size="sm">
            <a href="#order">Order Now</a>
          </Button>
        </div>

        <button
          className="lg:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-surface border-t border-border mt-4">
          <ul className="container container-px py-6 flex flex-col gap-5">
            {LINKS.map((link) => (
              <li key={link.href}><a href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Button asChild className="w-full">
                <a href="#order" onClick={() => setOpen(false)}>
                  Order Now
                </a>
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}