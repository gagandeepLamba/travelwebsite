import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/seo/schema";

export interface ThemeContent {
  heading: string;
  overview: string[];
  faqs: { question: string; answer: string }[];
}

export function ThemeOverview({ heading, overview, faqs }: ThemeContent) {
  return (
    <section className="mt-14 sm:mt-20">
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}

      <Reveal className="mx-auto max-w-3xl">
        <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
          {heading}
        </h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {overview.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Reveal>

      {faqs.length > 0 && (
        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
            Frequently asked questions
          </h2>
          <Accordion className="mt-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={i}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      )}
    </section>
  );
}
