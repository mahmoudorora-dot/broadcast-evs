import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Cpu, Monitor, Radio, Camera, Cable, Tv, Video, PlayCircle, Presentation, Globe, Settings, Wifi, Cloud, Laptop } from "lucide-react";

const categories = [
  {
    title: "Replay & Playout",
    skills: [
      { label: "EVS XT2 / XT3", icon: Monitor, level: 95 },
      { label: "InFlow Replay", icon: Video, level: 90 },
      { label: "Slow-Motion Control", icon: PlayCircle, level: 92 },
      { label: "Highlight Edits", icon: Cpu, level: 88 },
      { label: "Ingest & Playout", icon: Radio, level: 90 },
    ],
  },
  {
    title: "Live Studio",
    skills: [
      { label: "Blackmagic ATEM", icon: Tv, level: 88 },
      { label: "Sony Exposure", icon: Monitor, level: 85 },
      { label: "Teleprompter", icon: Presentation, level: 92 },
      { label: "Character Generator", icon: Laptop, level: 80 },
      { label: "Multiviewers", icon: Radio, level: 87 },
    ],
  },
  {
    title: "IP Video & Streaming",
    skills: [
      { label: "RTMP / RTMPS", icon: Globe, level: 93 },
      { label: "SRT Protocol", icon: Wifi, level: 90 },
      { label: "NDI Protocols", icon: Cloud, level: 88 },
      { label: "Wirecast Pro", icon: Video, level: 90 },
      { label: "vMix", icon: Tv, level: 92 },
      { label: "OBS Studio", icon: PlayCircle, level: 95 },
      { label: "Restream.io", icon: Cloud, level: 85 },
    ],
  },
  {
    title: "Broadcast Engineering",
    skills: [
      { label: "Signal Routing", icon: Cable, level: 92 },
      { label: "Patch Panels", icon: Settings, level: 88 },
      { label: "Camera CCU Setup", icon: Camera, level: 90 },
      { label: "SDI / Fiber Converters", icon: Cable, level: 87 },
      { label: "Multi-Channel Recorders", icon: Cpu, level: 85 },
    ],
  },
  {
    title: "IT & Networking",
    skills: [
      { label: "Layer-1 Troubleshooting", icon: Wifi, level: 90 },
      { label: "PoE Verification", icon: Laptop, level: 88 },
      { label: "LAN / WLAN Config", icon: Globe, level: 92 },
      { label: "Hardware Diagnostics", icon: Cpu, level: 90 },
    ],
  },
];

const SkillRow = ({ skill, index }: { skill: { label: string; icon: React.ElementType; level: number }; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = skill.icon;

  return (
    <div ref={ref} className="group py-1.5">
      <div className="flex items-center gap-2 mb-1">
        <Icon size={13} className="text-primary/70 group-hover:text-primary transition-colors shrink-0" />
        <span className="text-xs text-silver/90 group-hover:text-foreground transition-colors truncate flex-1">
          {skill.label}
        </span>
        <span className="text-[10px] font-mono text-muted-foreground tabular-nums">{skill.level}%</span>
      </div>
      <div className="h-[3px] w-full rounded-full bg-border/50 overflow-hidden">
        <div
          className="h-full rounded-full bg-primary/80 transition-all duration-1000 ease-out"
          style={{ width: isInView ? `${skill.level}%` : "0%", transitionDelay: `${index * 40}ms` }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" aria-label="Technical skills" className="py-16 bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0 broadcast-grid opacity-10 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-[10px] font-display font-semibold tracking-widest uppercase text-primary">
              System Status: Online
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-2">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-12 h-0.5 bg-primary rounded-full mb-8" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: ci * 0.05 }}
                className="rounded-lg border border-border/70 bg-background/40 p-4 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-border/50">
                  <h3 className="text-[11px] font-display font-semibold tracking-wider uppercase text-primary">
                    {cat.title}
                  </h3>
                  <span className="text-[10px] font-mono text-muted-foreground">{cat.skills.length}</span>
                </div>
                <div className="divide-y divide-border/30">
                  {cat.skills.map((skill, i) => (
                    <SkillRow key={skill.label} skill={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
