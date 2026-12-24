import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { RATE_LABEL, RATE_NOTE } from "@/lib/booking";
import SectionHeading from "./SectionHeading";
const faqs = [
  { question: "What is the day rate?", answer: `The operator rate is ${RATE_LABEL}. ${RATE_NOTE} For a multi-day or full-project booking, send the schedule so the scope and total can be confirmed.` },
  { question: "Is a laptop or equipment included?", answer: "No. The day rate covers operation only, excluding laptop and equipment. If equipment is required, it is charged separately. We agree what you provide and what is needed before confirming the booking." },
  { question: "Can you work elsewhere in the UAE?", answer: "Based in Dubai Production City, I take enquiries for productions across the UAE. Send the venue and emirate so travel arrangements and any related costs can be agreed before booking." },
  { question: "How much notice do you need?", answer: "Send your dates as early as possible. Short-notice enquiries are welcome, but availability is confirmed directly — it is not guaranteed by submitting the form." },
  { question: "What should I send to book?", answer: "Send your date, venue and emirate, event type, required service, call time and expected schedule. Include the equipment list, any playback or graphics needs, and your production contact. We confirm tasks and equipment, then confirm the booking." },
];
const FaqSection = () => <section id="faq" aria-label="Booking frequently asked questions" className="section-space site-container"><div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16"><SectionHeading number="05" label="Before we go live" title="A few practical details." description="Clear expectations before the first cable is run." /><Accordion type="single" collapsible className="min-w-0">{faqs.map((faq, i) => <AccordionItem value={`faq-${i}`} key={faq.question}><AccordionTrigger className="text-left text-base py-6 gap-5 hover:no-underline hover:text-primary">{faq.question}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed pr-6">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>;
export default FaqSection;
