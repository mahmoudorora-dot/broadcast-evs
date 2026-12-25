import { ArrowUpRight } from "lucide-react";
import { services, ServiceId, RATE_NOTE } from "@/lib/booking";
import SectionHeading from "./SectionHeading";
const RateCardSection = ({ onSelect }: { onSelect: (id: ServiceId) => void }) => (
  <section id="rates" aria-label="Competitive competitive rates" className="section-space bg-card/50 border-y border-border">
    <div className="site-container">
      <SectionHeading number="02" label="Rates" title="Competitive rates." description="Competitive rates — contact me for a quote based on position, hours, location and equipment. Equipment is charged separately. Full streaming setup packages are quoted after assessing your devices, internet and cameras." />
      <div className="border border-border rounded-sm overflow-hidden">
        {services.map((service, i) => <a key={service.id} href="#booking" onClick={() => onSelect(service.id)} className={`grid grid-cols-[1fr_auto] sm:grid-cols-[3rem_1fr_auto_2rem] items-center gap-3 sm:gap-5 px-5 sm:px-7 py-5 hover:bg-primary/5 transition-colors ${i > 0 ? "border-t border-border" : ""}`}>
          <span className="hidden sm:block font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
          <span className="font-display text-lg sm:text-2xl">{service.title}</span>
          <span className="font-display text-base sm:text-xl text-primary whitespace-nowrap">{service.rate}</span>
          <ArrowUpRight size={17} className="hidden sm:block text-primary" />
        </a>)}
        {[["Quick remote fix — OBS / TikTok LIVE", "Competitive rate — ask for a quote"], ["Setup + Training + Follow-up package", "Competitive rate — ask for a quote"]].map(([title, rate]) => <div key={title} className="grid grid-cols-[1fr_auto] sm:grid-cols-[3rem_1fr_auto_2rem] items-center gap-3 sm:gap-5 px-5 sm:px-7 py-5 border-t border-border">
          <span className="hidden sm:block font-mono text-xs text-muted-foreground">·</span>
          <span className="font-display text-lg sm:text-2xl">{title}</span>
          <span className="font-display text-base sm:text-xl text-primary whitespace-nowrap">{rate}</span>
          <span className="hidden sm:block" />
        </div>)}
        <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[3rem_1fr_auto_2rem] items-center gap-3 sm:gap-5 px-5 sm:px-7 py-5 border-t border-border bg-background/40">
          <span className="hidden sm:block font-mono text-xs text-muted-foreground">{String(services.length + 1).padStart(2, "0")}</span>
          <span className="font-display text-lg sm:text-2xl">Full project / multi-day production</span>
          <span className="font-display text-base sm:text-xl text-primary whitespace-nowrap">Competitive rate — ask for a quote</span>
          <span className="hidden sm:block" />
        </div>
      </div>
      <p className="mt-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">{RATE_NOTE} <span lang="ar" dir="rtl" className="[unicode-bidi:isolate]">أسعار تنافسية — تواصل معي لعرض سعر حسب البوزيشن والساعات والمكان والمعدات، والمعدات تُحسب منفصلة.</span></p>
    </div>
  </section>
);
export default RateCardSection;
