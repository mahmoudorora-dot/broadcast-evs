import { ArrowUpRight } from "lucide-react";
import { services, ServiceId } from "@/lib/booking";
import SectionHeading from "./SectionHeading";
const extraServices = [
  "Quick remote fix — OBS / TikTok LIVE",
  "Setup + Training + Follow-up package",
  "Full project / multi-day production",
];
const RateCardSection = ({ onSelect }: { onSelect: (id: ServiceId) => void }) => (
  <section id="rates" aria-label="Services and positions" className="section-space bg-card/50 border-y border-border">
    <div className="site-container">
      <SectionHeading number="02" label="Services" title="Services & positions." description="Choose the position you need for your production or stream, then send me the date and venue on WhatsApp." />
      <div className="border border-border rounded-sm overflow-hidden">
        {services.map((service, i) => <a key={service.id} href="#booking" onClick={() => onSelect(service.id)} className={`flex items-center gap-4 sm:gap-5 px-5 sm:px-7 py-5 hover:bg-primary/5 transition-colors ${i > 0 ? "border-t border-border" : ""}`}>
          <span className="font-mono text-xs text-muted-foreground shrink-0">{String(i + 1).padStart(2, "0")}</span>
          <span className="font-display text-lg sm:text-2xl flex-1 min-w-0">{service.title}</span>
          <ArrowUpRight size={17} className="text-primary shrink-0" />
        </a>)}
        {extraServices.map((title, i) => <div key={title} className="flex items-center gap-4 sm:gap-5 px-5 sm:px-7 py-5 border-t border-border">
          <span className="font-mono text-xs text-muted-foreground shrink-0">{String(services.length + i + 1).padStart(2, "0")}</span>
          <span className="font-display text-lg sm:text-2xl flex-1 min-w-0">{title}</span>
        </div>)}
      </div>
      <p className="mt-5 text-sm sm:text-base text-primary leading-relaxed">Prices on request — competitive rates, quoted based on position, hours, location and equipment. Equipment is charged separately. <span lang="ar" dir="rtl" className="[unicode-bidi:isolate]">الأسعار عند الطلب — أسعار تنافسية تُحدد حسب البوزيشن والساعات والمكان والمعدات، والمعدات تُحسب منفصلة.</span></p>
    </div>
  </section>
);
export default RateCardSection;
