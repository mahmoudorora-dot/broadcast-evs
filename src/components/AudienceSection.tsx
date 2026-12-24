import { Trophy, Presentation, Award, Tv, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
const sectors = [
  { icon: Trophy, title: "Sports & tournaments", text: "EVS replay, installation and signal operation for championships and live match coverage." },
  { icon: Presentation, title: "Conferences & forums", text: "CG, screens, teleprompter and streaming for stages, summits and media forums." },
  { icon: Award, title: "Awards & live shows", text: "Playback, graphics and show operation coordinated with your production team." },
  { icon: Tv, title: "Production companies & OB", text: "Extra experienced hands, equipment sourcing and multi-position crew for your UAE production." },
];
const AudienceSection = () => <section id="sectors" aria-label="Sectors served" className="section-space site-container">
  <SectionHeading number="03" label="Sectors" title="Built for your production." description="For production companies, TV channels, tournament and event organisers who need reliable operation for a day or a full project." />
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">{sectors.map(({ icon: Icon, title, text }) => <div key={title} className="border-l border-primary/40 pl-6"><Icon size={22} className="text-primary mb-4" /><h3 className="text-xl font-display">{title}</h3><p className="text-sm text-muted-foreground mt-3 leading-relaxed">{text}</p></div>)}</div>
  <a href="#booking" className="inline-flex gap-2 items-center mt-9 text-sm text-primary">Tell us what your show needs <ArrowUpRight size={16} /></a>
</section>;
export default AudienceSection;
