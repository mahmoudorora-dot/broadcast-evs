import { MonitorPlay, PanelsTopLeft, Presentation, Radio, Cable, Network, ArrowUpRight } from "lucide-react";
import { services, ServiceId } from "@/lib/booking";
import SectionHeading from "./SectionHeading";
const icons = [MonitorPlay, PanelsTopLeft, Presentation, Radio, Cable, Network];
const ServicesSection = ({ onSelect }: { onSelect: (id: ServiceId) => void }) => (
  <section id="services" aria-label="Broadcast operation services" className="section-space site-container">
    <SectionHeading number="01" label="What you can book" title="Six services. One reliable operator." description="Hands-on operation for the production desk, the stage and the signal chain. Choose the role your next show needs." />
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {services.map((service, i) => { const Icon = icons[i]; return <article key={service.id} className="service-card group">
        <div className="flex justify-between items-center mb-8"><Icon className="text-primary" size={25} strokeWidth={1.4} /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
        <h3 className="font-display text-2xl font-semibold leading-tight">{service.title}</h3>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{service.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">{service.tags.map(tag => <span key={tag} className="text-[10px] border border-border px-2 py-1 text-silver rounded-sm">{tag}</span>)}</div>
        <a href="#booking" onClick={() => onSelect(service.id)} className="mt-7 pt-4 border-t border-border flex justify-between items-center text-sm text-foreground hover:text-primary">Enquire about this service <ArrowUpRight size={17} className="text-primary" /></a>
      </article>; })}
    </div>
  </section>
);
export default ServicesSection;
