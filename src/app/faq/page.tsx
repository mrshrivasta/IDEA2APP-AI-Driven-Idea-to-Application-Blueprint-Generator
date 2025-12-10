import { Footer } from "@/components/landing/footer"
import { Header } from "@/components/landing/header"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  const faqs = [
    {
      question: "How does IDEA2APP work?",
      answer: "IDEA2APP uses advanced AI to analyze your app idea and generate a comprehensive technical blueprint. This includes database schema, API endpoints, frontend component structure, and suggested libraries."
    },
    {
      question: "Is the generated code ready for production?",
      answer: "The blueprints provide a solid architectural foundation and implementation guide. While they include significant code snippets, they are intended to be a starting point for development rather than a fully finished product."
    },
    {
      question: "Can I export my blueprints?",
      answer: "Yes! You can export your blueprints as JSON or view them in our interactive dashboard. We are working on PDF and Markdown export options as well."
    },
    {
      question: "What's included in the Free plan?",
      answer: "The Free plan includes 3 blueprint generations per month and access to all standard features. Pro users get unlimited generations and priority support."
    },
    {
      question: "Do you offer refunds?",
      answer: "We offer a 14-day money-back guarantee for our Pro subscriptions if you are not satisfied with the service."
    }
  ]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-muted-foreground text-lg">
              Everything you need to know about IDEA2APP and how it works.
            </p>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent>
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  )
}
