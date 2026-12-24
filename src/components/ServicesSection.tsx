import { ArrowUpRight } from "lucide-react";
import { services, ServiceId } from "@/lib/booking";
import { withBase } from "@/lib/media";
import SectionHeading from "./SectionHeading";
const ServicesSection = ({ onSelect }: { onSelect: (id: ServiceId) => void }) => (
  <section id="services" aria-label="Broadcast operation services" className="section-space site-container">
    <SectionHeading number="01" label="Operation services" title="Positions you can book." description="Hands-on operation for the production desk, the stage and the signal chain — plus full TikTok LIVE / OBS streaming setup for creators and companies, and equipment and crew sourcing for full productions. Choose the position your next show needs." />
    <div className="grid md:grid-cols-2 gap-5">
      {services.map((service, i) => <article key={service.id} className="group border border-border rounded-sm overflow-hidden bg-card/50 hover:border-primary/50 transition-colors flex flex-col">
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img src={withBase(service.image)} alt={service.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
          <span className="absolute top-4 left-4 font-mono text-xs text-foreground/80">0{i + 1}</span>
          <p className="absolute bottom-4 left-5 font-display text-xl text-primary">{service.rate}</p>
        </div>
        <div className="p-6 sm:p-7 flex flex-col flex-1">
          <h3 className="font-display text-2xl sm:text-3xl leading-tight">{service.title}</h3>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{service.description}</p>{"descriptionAr" in service && service.descriptionAr && <p lang="ar" dir="rtl" className="mt-3 text-sm text-muted-foreground leading-relaxed text-right flex-1">{service.descriptionAr}</p>}
          <div className="mt-5 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="text-[10px] border border-border px-2 py-1 text-silver rounded-sm">{tag}</span>)}</div>
          <a href="#booking" onClick={() => onSelect(service.id)} className="mt-7 pt-4 border-t border-border flex justify-between items-center text-sm hover:text-primary">Enquire about this position <ArrowUpRight size={17} className="text-primary" /></a>
        </div>
      </article>)}
    </div>
  </section>
);
export default ServicesSection;
