import './faq.css';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqItems = [
  {
    id: "1",
    title: "What is your typical project timeline?",
    content:
      "It depends on the complexity. A small landing page or portfolio can be completed in 1–2 weeks, while full-scale web applications may take 4–8 weeks. I usually start with setting up the architecture, followed by component development, styling, and performance optimization.",
  },
  {
    id: "2",
    title: "Do you offer ongoing maintenance and support?",
    content:
      "Yes, I provide post-launch support including bug fixes, performance improvements, feature updates, and technical assistance to keep your website or app running smoothly.",
  },
  {
    id: "3",
    title: "Can you work with existing design systems or APIs?",
    content:
      "Absolutely. I can integrate your existing design system, follow brand guidelines, and connect APIs or backend services to ensure seamless functionality and consistent user experience.",
  },
  {
    id: "4",
    title: "How do you handle revisions and feedback?",
    content:
      "I follow an agile, feedback-driven process. I usually share progress early, gather input, and adjust the implementation in 2–3 iteration rounds. Feedback is encouraged at every stage to align with your goals.",
  },
  {
    id: "5",
    title: "How do I get started?",
    content:
      "You can begin by sharing your project requirements, tech stack preferences, and any existing designs or wireframes. From there, I’ll provide a proposal with timeline, scope, and deliverables. Once approved, we’ll start development right away.",
  }  
];

export default function FAQPage() {
  return (
    <div className="w-full bg-white py-8 sm:py-12 lg:py-16 lg:px-12">
      <div className="mx-auto mt-2 max-w-8xl px-4 sm:px-6">
        <main>
          <p className="graytext mb-6 text-center">[06] — FAQ</p>
          <h1 className='custom-line-height lg:font-medium font-bold sm:font-bold tracking-tighter-custom sm:tracking-tighter-custom leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center sm:text-center mb-4 sm:mb-8 text-black'>Got Questions?</h1>
          <div className="flex justify-center mt-16 sm:mt-30">
            <Accordion type="single" collapsible className="w-full max-w-5xl space-y-2" defaultValue="1">
              {faqItems.map((item) => (
                <AccordionItem
                  value={item.id}
                  key={item.id}
                  className="rounded-lg custom-border bg-background p-4 cursor-pointer"
                >
                  <AccordionTrigger className="flex flex-1 items-center gap-3 py-2 text-left text-[18px] sm:text-[20px] leading-6 transition-all hover:no-underline font-semibold sm:font-semibold lg:font-normal">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="pb-2 text-gray mt-3 text-[16px] leading-8">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </main>
      </div>
    </div>
  );
}
