import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQ() {
  const faqData = [
    {
      id: "item-1",
      question: "Can I cancel anytime?",
      answer: "Choose your plan and enjoy exclusive benefits including discounts, loyalty points, free shipping, and special gifts for your pup. Cancel or change plans anytime."
    },
    {
      id: "item-2",
      question: "What happens if I add more than 1 dog?",
      answer: "Choose your plan and enjoy exclusive benefits including discounts, loyalty points, free shipping, and special gifts for your pup. Cancel or change plans anytime."
    },
    {
      id: "item-3",
      question: "How do discounts apply?",
      answer: "Choose your plan and enjoy exclusive benefits including discounts, loyalty points, free shipping, and special gifts for your pup. Cancel or change plans anytime."
    },
    {
      id: "item-4",
      question: "Can I cancel anytime?",
      answer: "Choose your plan and enjoy exclusive benefits including discounts, loyalty points, free shipping, and special gifts for your pup. Cancel or change plans anytime."
    }
  ];

  return (
    <div className="max-w-5xl mx-auto mt-25">
      <div className="text-center">
        <h1 className="heading">Frequently Asked Questions</h1>
        <p className="subheading mt-5 mb-16">Everything you need to know about our membership</p>
      </div>
      <Accordion
        type="single"
        collapsible
        defaultValue="item-1"
      >
        {faqData.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>{faq.answer}</p>
            </AccordionContent>
            <div className="border border-primary/30"></div>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}