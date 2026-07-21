import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { Faq } from "@/lib/faqs"

/** Renders a list of FAQs as an accordion. Shared by the homepage and landing pages. */
export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion type="single" collapsible className="space-y-4">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} value={`item-${index}`} className="glass glass-hover border-b-0 px-6">
          <AccordionTrigger className="py-5 text-left text-base font-medium text-white hover:text-cyan-400 hover:no-underline">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 leading-relaxed text-gray-400">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
