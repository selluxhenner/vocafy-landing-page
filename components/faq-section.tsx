import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FaqSection() {
  const faqs = [
    {
      question: "Can anybody create a wordlist?",
      answer:
        "Yes, anybody with a free account can create new wordlists. You can create custom wordlists tailored to your learning needs and share them with others.",
    },
    {
      question: "Why should I choose Vocafy as my learning app?",
      answer:
        "Vocafy is a free, modern learning app that uses innovative techniques to help you learn vocabulary faster. Unlike traditional apps, we offer multiple learning modes, progress tracking, and a community-driven approach.",
    },
    {
      question: "Is there a fee to use Vocafy?",
      answer:
        "Vocafy is currently free to use and we plan to keep it free in the future. We believe quality education should be accessible to everyone.",
    },
    {
      question: "What lernmethods are included in Vocafy?",
      answer:
        "Vocafy includes Cards, Learn by typing, Test mode, and Multiple Choice. We are also planning to add more modes like Assign, Memory, and Gravity in future updates.",
    },
    {
      question: "Is it possible to propose ideas or new lernmethods?",
      answer:
        "Yes, we are happy to receive ideas and feedback! Contact us through our support channels and we will consider your suggestions for future updates.",
    },
  ]

  return (
    <section id="questions" className="py-20 relative overflow-hidden">
      {/* Decorative accent shape */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-20">
        <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-blue-500 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Questions</h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gray-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl px-6 hover:border-cyan-500/50 transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-white hover:text-cyan-400 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 pb-4">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
