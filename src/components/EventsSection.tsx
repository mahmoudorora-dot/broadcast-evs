import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
const credits = [
  { title: "World Snooker Championship Jeddah 2024", type: "Broadcast installation & operation" },
  { title: "World Karate Championship Abu Dhabi 2025 and Fujairah 2023-2025", type: "Broadcast installation & operation" },
  { title: "World Jiu-Jitsu Championship Abu Dhabi 2025 and Fujairah 2024", type: "Broadcast installation & operation" },
  { title: "THE SIGNAL - Ajman Media Forum 2026", type: "Teleprompter & CG Operator" },
  { title: "13th Abu Dhabi Strategic Debate 2026", type: "CG Operator" },
  { title: "EIOC 2026 Dubai", type: "technical production / Zoom integration" },
  { title: "Libya 2026", type: "DIT / technical integration / EVS Operator" },
];
const EventsSection = () => <section id="events" aria-label="Selected production credits" className="section-space bg-card/40 border-y border-border"><div className="site-container">
  <SectionHeading number="05" label="Selected work" title="From world championships to live forums." description="Selected credits from my own work across sports, conferences and live broadcasts, with my role on each." />
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{credits.map((credit, index) => <article key={credit.title} className="p-6 border border-border bg-background/50 rounded-sm hover:border-primary/40 transition-colors"><div className="flex justify-between mb-6 text-xs font-mono text-muted-foreground"><span>{String(index + 1).padStart(2, "0")} / CREDIT</span><ArrowUpRight size={16} className="text-primary/60" /></div><h3 className="font-display text-xl font-semibold leading-snug">{credit.title}</h3><p className="mt-4 text-xs text-primary leading-relaxed">{credit.type}</p></article>)}</div>
</div></section>;
export default EventsSection;
