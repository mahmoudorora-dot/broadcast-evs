import { ArrowUpRight, MonitorPlay, Radio, SlidersHorizontal, GraduationCap, Network, Cable, Type, ScrollText, Package, Users } from "lucide-react";
import { services, ServiceId } from "@/lib/booking";
import SectionHeading from "./SectionHeading";
const icons = [Radio, SlidersHorizontal, MonitorPlay, MonitorPlay, GraduationCap, MonitorPlay, Network, Cable, ScrollText, Package, Users];
const ServicesSection = ({ onSelect }: { onSelect: (id: ServiceId) => void }) => (
  <section id="services" aria-label="Broadcast operation services" className="section-space site-container">
    <SectionHeading number="01" label="Operation services" title="Positions you can book." description="Direct-booking priority: stream operator, OBS operator and screen operator in Dubai / UAE, plus full TikTok LIVE / OBS streaming setup and training for creators and TikTokers. EVS replay and the rest of the broadcast desk are also available." />
    <div className="grid md:grid-cols-2 gap-5">
      {services.map((service, i) => <article key={service.id} className="group border border-border rounded-sm overflow-hidden bg-card/50 hover:border-primary/50 transition-colors flex flex-col">
        <div className="flex items-center justify-between px-6 sm:px-7 pt-6"><span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>{(() => { const Icon = icons[i] ?? MonitorPlay; return <Icon size={26} className="text-primary" aria-hidden />; })()}</div>
        <div className="p-6 sm:p-7 flex flex-col flex-1">
          <h3 className="font-display text-2xl sm:text-3xl leading-tight">{service.title}</h3>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{service.description}</p>{"descriptionAr" in service && service.descriptionAr && <p lang="ar" dir="rtl" className="mt-3 text-sm text-muted-foreground leading-relaxed text-right flex-1">{service.descriptionAr}</p>}
          <div className="mt-5 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="text-[10px] border border-border px-2 py-1 text-silver rounded-sm">{tag}</span>)}</div>
          {"landing" in service && service.landing && <a href={service.landing} className="mt-5 text-sm text-primary hover:underline">Stream / OBS / screen operator details in Dubai & UAE</a>}<a href="#booking" onClick={() => onSelect(service.id)} className="mt-7 pt-4 border-t border-border flex justify-between items-center text-sm hover:text-primary">Enquire about this position <ArrowUpRight size={17} className="text-primary" /></a>
        </div>
      </article>)}
    </div>
  </section>
);
export default ServicesSection;
