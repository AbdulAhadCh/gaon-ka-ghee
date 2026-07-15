import { Facebook, Instagram, Music2 } from "lucide-react";
import { PourDivider } from "@/components/pour-divider";

const SOCIALS = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Music2, href: "#", label: "TikTok" },
];

export function Footer() {
  return (
    <footer id="contact" className="relative bg-primary text-background">
      <div className="rotate-180">
        <PourDivider tone="background" />
      </div>

      <div className="container container-px pt-4 pb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-background/15">
          <a href="#home" className="flex items-baseline gap-2">
            <span className="font-display text-2xl text-background">Gaon</span>
            <span className="font-display text-2xl italic text-gold">
              Ka Ghee
            </span>
          </a>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium border border-background/30 rounded-full px-5 py-2.5 hover:bg-background hover:text-primary transition-colors"
            >
              WhatsApp Us
            </a>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-background/25 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-ink transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-background/60 text-center pt-8">
          © {new Date().getFullYear()} Gaon Ka Ghee. All rights reserved. Made
          with love in Pakistan.
        </p>
      </div>
    </footer>
  );
}
