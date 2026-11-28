import { Accordion, AccordionItem } from "@/components/ui/accordion"

export interface FaqItem {
  question: string
  answer: string
}

/** A list of questions as an accordion. Shared by the home page, the pricing page and the SEO pages. */
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  return (
    <Accordion className="faq">
      {faqs.map((faq, index) => (
        <AccordionItem key={index} question={faq.question} group="fragen" className="faq-item">
          {faq.answer}
        </AccordionItem>
      ))}
    </Accordion>
  )
}
