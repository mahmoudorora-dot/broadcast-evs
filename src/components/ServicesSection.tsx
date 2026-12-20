import { motion } from "framer-motion";
import { Clapperboard, RadioTower, Truck, Network, SlidersHorizontal, Trophy, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Clapperboard,
    title: "EVS Replay & Slow-Motion",
    description:
      "Frame-accurate instant replays, slow-motion, highlight edits and clip creation on EVS XT2/XT3 and InFlow systems during live transmissions.",
    tags: ["EVS XT3", "InFlow", "Slow-Mo", "Highlights"],
  },
  {
    icon: RadioTower,
    title: "Live Streaming & Webcasts",
    description:
      "Multi-destination IP streaming to YouTube Live, Twitch, Facebook, Instagram and TikTok via RTMP/RTMPS, SRT and NDI with live audio and graphics.",
    tags: ["OBS", "vMix", "Wirecast", "RTMP/SRT"],
  },
  {
    icon: Truck,
    title: "OB & Field Production",
    description:
      "OB van setup and strike, camera CCU configuration, signal routing, patch panels and multiviewer operations for outside broadcasts.",
    tags: ["OB Vans", "CCU", "Routing", "Multiviewer"],
  },
  {
    icon: Network,
    title: "AV-over-IP & Network Support",
    description:
      "NDI-based workflows, SDI/fiber baseband infrastructure, PoE verification and Layer-1 diagnostics under zero-downtime live constraints.",
    tags: ["NDI", "SDI/Fiber", "PoE", "Layer-1"],
  },
  {
    icon: SlidersHorizontal,
    title: "Studio Engineering",
    description:
      "Full studio integration — Blackmagic ATEM and Sony switchers, character generators, teleprompters, recorders and camera shading support.",
    tags: ["ATEM", "Sony", "Teleprompter", "CG"],
  },
  {
    icon: Trophy,
    title: "International Event Coverage",
    description:
      "End-to-end technical operation for world championships and flagship events — from load-in to final credits, anywhere in the world.",
    tags: ["World Events", "Travel Ready", "Zero Downtime"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" aria-label="Services offered" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 broadcast-grid opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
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
              Hire-Ready Services
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-2">
            What I <span className="text-gradient">Deliver</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-4" />
          <p className="text-muted-foreground text-sm max-w-2xl mb-12">
            Production roles I can fill on your next live broadcast — from EVS replay operation to full streaming engineering.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative p-6 rounded-xl bg-card border border-border transition-all duration-500 hover:border-primary/50 hover:glow-border hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Index number */}
                <span className="absolute top-4 right-5 text-4xl font-display font-bold text-primary/10 group-hover:text-primary/25 transition-colors duration-500">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                  <service.icon size={22} className="text-primary" />
                </div>

                <h3 className="font-display font-bold text-lg text-foreground mb-2 flex items-center gap-2">
                  {service.title}
                  <ArrowUpRight
                    size={16}
                    className="text-primary opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300"
                  />
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-display font-semibold tracking-wide"
                    >
                      {tag}
                    </span>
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

export default ServicesSection;
