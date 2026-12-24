import { Building2, Tv, Trophy, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
const audiences = [
  { icon: Building2, title: "Production companies", text: "An extra pair of experienced hands for your UAE crew — from load-in and rigging to live operation." },
  { icon: Tv, title: "TV channels", text: "Replay, graphics, teleprompter and playback support for live programming and outside broadcasts." },
  { icon: Trophy, title: "Tournament & event organisers", text: "Technical operation for sports, conferences and forums, coordinated with your production team." },
];
const AudienceSection = () => <section id="clients" aria-label="Who these services are for" className="section-space bg-card/50 border-y border-border">
  <div className="site-container"><SectionHeading number="02" label="Built for your production" title="The right support for your crew." description="For UAE production companies, TV channels, tournament and event organisers who need a reliable operator for a day or a full project." />
    <div className="grid md:grid-cols-3 gap-8">{audiences.map(({ icon: Icon, title, text }) => <div key={title} className="border-l border-primary/40 pl-6"><Icon size={22} className="text-primary mb-4" /><h3 className="text-xl font-display font-semibold">{title}</h3><p className="text-sm text-muted-foreground mt-3 leading-relaxed">{text}</p></div>)}</div>
    <a href="#booking" className="inline-flex gap-2 items-center mt-9 text-sm text-primary">Tell me what your show needs <ArrowUpRight size={16} /></a>
  </div>
</section>;
export default AudienceSection;
