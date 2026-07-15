import { Navbar } from "@/components/navbar";
import { HeroCarousel } from "@/components/hero-carousel";
import { TrustSection } from "@/components/trust-section";
import { OurStory } from "@/components/our-story";
import { Benefits } from "@/components/benefits";
import { Product } from "@/components/product";
import { Packaging } from "@/components/packaging";
import { Testimonials } from "@/components/testimonials";
import { Faq } from "@/components/faq";
import { OrderForm } from "@/components/order-form";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroCarousel />
      <TrustSection />
      <OurStory />
      <Benefits />
      <Product />
      <Packaging />
      <Testimonials />
      <Faq />
      <OrderForm />
      <Footer />
    </main>
  );
}
