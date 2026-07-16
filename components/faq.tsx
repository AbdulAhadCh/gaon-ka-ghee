import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { FadeIn } from "@/components/fade-in";
import type { FaqItem } from "@/types";

const FAQS: FaqItem[] = [
  {
    id: "f1",
    question: "How is Bilona ghee different from regular ghee?",
    answer:
      "Bilona ghee is made by first curdling milk into yogurt, then hand-churning it to extract butter, which is slow-cooked into ghee. This traditional process preserves nutrients and flavor that machine-made ghee loses.",
  },
  {
    id: "f2",
    question: "Where does the milk come from?",
    answer:
      "We source milk directly from trusted family-run farms in villages across Punjab, where cows are grass-fed and cared for using traditional methods.",
  },
  {
    id: "f3",
    question: "How long does delivery take?",
    answer:
      "Orders within major cities typically arrive in 2-4 business days. Other cities may take 4-6 business days. You'll be updated once your order is on its way.",
  },
  {
    id: "f4",
    question: "How should I store the ghee?",
    answer:
      "Store in a cool, dry place away from direct sunlight. Refrigeration isn't necessary but can extend freshness further. Always use a dry spoon.",
  },
  {
    id: "f5",
    question: "What is the shelf life?",
    answer:
      "Ghar Ka Ghee stays fresh for up to 12 months from the date of packaging when stored properly, thanks to the natural preservation of the Bilona process.",
  },
];

export function Faq() {
  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="container container-px max-w-3xl">
        <FadeIn className="text-center mb-14">
          <p className="eyebrow mb-4 justify-center flex">FAQ</p>
          <h2 className="text-4xl md:text-5xl text-balance">
            Common Questions
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((f) => (
              <AccordionItem key={f.id} value={f.id}>
                <AccordionTrigger>{f.question}</AccordionTrigger>
                <AccordionContent>{f.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>
      </div>
    </section>
  );
}
