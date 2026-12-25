import { Download, ArrowUpRight } from "lucide-react";
import { withBase } from "@/lib/media";
import { LINKEDIN_URL } from "@/lib/booking";
import ExperienceSection from "./ExperienceSection";
import SectionHeading from "./SectionHeading";
const AboutSection = () => <section id="about" aria-label="About Mahmoud Orabi" className="section-space bg-card/40 border-t border-border"><div className="site-container grid md:grid-cols-[0.55fr_1fr] gap-10 lg:gap-16 items-start">
  <div className="max-w-sm"><img src={withBase("images/webp/album-evs-replay.webp")} alt="Mahmoud Orabi at the EVS replay position during live production" loading="lazy" className="aspect-[4/5] min-h-[420px] w-full object-cover rounded-sm border border-border" /><p className="text-xs text-muted-foreground mt-3">Mahmoud Orabi · EVS replay position — live production</p></div>
  <div><SectionHeading number="08" label="The operator behind the work" title="I'm Mahmoud Orabi." /><p className="text-silver leading-relaxed">A Dubai-based EVS Operator and Broadcast Media Specialist with live production experience since 2020. I work alongside directors, producers and technical crews to keep replay, graphics, playback and signal workflows ready for the show.</p><p className="mt-4 text-sm text-muted-foreground leading-relaxed">From sports broadcasts to conference stages, my focus is practical: understand the brief, prepare carefully and work closely with your team. My cloud streaming experience is RTMP; I work with NDI workflows and AV-over-IP signal paths.</p><ExperienceSection /><div className="flex flex-wrap gap-3 mt-7"><a href={withBase("Mahmoud_Orabi_CV.pdf")} download className="action-secondary text-xs"><Download size={16} /> Download CV</a><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center text-sm text-silver hover:text-primary">Connect on LinkedIn <ArrowUpRight size={16} /></a></div></div>
</div></section>;
export default AboutSection;
