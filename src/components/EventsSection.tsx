import { motion } from "framer-motion";
import { Trophy, MapPin, CalendarDays, ArrowUpRight } from "lucide-react";

const events = [
  {
    title: "THE SIGNAL – Ajman Media Forum 2026",
    location: "Ajman",
    year: "18 – 19 Nov 2026",
    role: "Teleprompter & CG Operator",
    outcome: "Teleprompter and on-screen graphics for the main stage.",
  },
  {
    title: "13th Abu Dhabi Strategic Debate (ADSD)",
    location: "Abu Dhabi",
    year: "Nov 2026",
    role: "CG Operator",
    outcome: "On-screen graphics and visual presentation across two live days.",
  },
  {
    title: "EIOC 2026 – Excellence in Oncology Care",
    location: "Dubai",
    year: "2026",
    role: "Technical Production & Online Meeting Operations",
    outcome: "Zoom integration, live hall feed, console audio and real-time remote delivery.",
  },
  {
    title: "Libya Live Broadcast Project",
    location: "Libya",
    year: "2026",
    role: "DIT, Broadcast Engineering & EVS Operator",
    outcome: "DIT for ENG pre-production, flight case setup, then EVS Operator on live shows.",
  },
  {
    title: "Sheikh Mansour bin Zayed Agricultural Excellence Award",
    location: "UAE",
    year: "2026",
    role: "EVS Operator & Streaming Technician",
    outcome: "Live replay and multi-platform stream coverage for the award ceremony broadcast.",
  },
  {
    title: "Dubai Horse World Cup",
    location: "Dubai",
    year: "2024 – 2026",
    role: "EVS Operator & Live Production",
    outcome: "Three consecutive editions of flagship equestrian coverage with live replay and streaming.",
  },
  {
    title: "Sona'a Al Amal – Live Broadcast",
    location: "Dubai",
    year: "2024 – 2025",
    role: "EVS Operator & Broadcast Technician",
    outcome: "Live broadcast operation across two seasons of the program.",
  },
  {
    title: "TikTok Award",
    location: "UAE",
    year: "2025",
    role: "Live Streaming Technician",
    outcome: "Multi-platform live streaming production for the awards show.",
  },
  {
    title: "Al Wathba Camel Race",
    location: "Abu Dhabi",
    year: "2023 – 2025",
    role: "EVS Operator & Replay Specialist",
    outcome: "Three seasons of live camel racing coverage with instant replay packages.",
  },
  {
    title: "World Karate Championship",
    location: "Fujairah",
    year: "2023 – 2025",
    role: "EVS Operator & Broadcast Technician",
    outcome: "World championship coverage across three consecutive editions.",
  },
  {
    title: "Expo 2020 Climate Conference",
    location: "Dubai",
    year: "2020",
    role: "EVS Operator",
    outcome: "Conference broadcast support during the Expo legacy period.",
  },
  {
    title: "World Jiu-Jitsu Championship",
    location: "Fujairah",
    year: "2024",
    role: "EVS Operator & Live Production",
    outcome: "World championship live coverage with replay and highlights operation.",
  },
  {
    title: "World Snooker Championship",
    location: "Riyadh",
    year: "2024",
    role: "EVS Operator & Replay Specialist",
    outcome: "Flagship snooker championship broadcast — frame-accurate replay operation for the main draw.",
  },
  {
    title: "World 9-Ball Pool Championship",
    location: "Jeddah",
    year: "2024",
    role: "EVS Operator & Broadcast Technician",
    outcome: "World championship pool coverage with live streaming and replay integration.",
  },
];

const EventsSection = () => {
  return (
    <section id="events" aria-label="Major broadcast events" className="py-24 bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0 broadcast-grid opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-primary">
              Selected Work
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-2">
            Signature <span className="text-gradient">Broadcasts</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-4" />
          <p className="text-muted-foreground text-sm max-w-2xl mb-12">
            Live events, sports productions and media forums delivered across the region — each one live, each one on time.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {events.map((event, i) => (
              <motion.article
                key={event.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative p-6 rounded-xl bg-background border border-border transition-all duration-500 hover:border-primary/50 hover:glow-border overflow-hidden flex flex-col"
              >
                {/* Index + hover glow */}
                <span className="absolute top-4 right-5 text-3xl font-display font-bold text-primary/10 group-hover:text-primary/25 transition-colors duration-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Trophy size={18} className="text-primary" />
                  </div>
                  <span className="text-[10px] font-display font-semibold tracking-widest uppercase text-primary/80 leading-tight">
                    {event.role}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-foreground mb-3 leading-tight flex-1">
                  {event.title}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                  {event.outcome}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <div className="flex items-center gap-2.5 text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} className="text-primary/60" />
                      {event.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={11} className="text-primary/60" />
                      {event.year}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventsSection;
