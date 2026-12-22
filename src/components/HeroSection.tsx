import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, ChevronDown, Play, Radio, Download } from "lucide-react";
import { useRef, useState } from "react";
import { withBase } from "@/lib/media";

const heroVideoSrc = withBase("videos/hero-bg.mp4");
const heroPosterSrc = withBase("images/local-hero-background.jpg");
const profilePhoto = "/profile-photo.jpeg";

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] },
  }),
};

const stats = [
  { value: "8+", label: "Years Live Broadcast" },
  { value: "200+", label: "Live Events Covered" },
  { value: "50+", label: "EVS Systems Operated" },
  { value: "10+", label: "Intl. Productions" },
];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [profileError, setProfileError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "20%"]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Video / image background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: videoY }}>
        {!videoFailed ? (
          <video
            className="w-full h-[115%] object-cover"
            src={heroVideoSrc}
            poster={heroPosterSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("${heroPosterSrc}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        )}
      </motion.div>

      {/* Cinematic overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/80 via-background/45 to-background/85" />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-background/70 via-transparent to-background/30" />
      <div className="absolute inset-0 z-0 broadcast-grid opacity-25 pointer-events-none" />
      <div className="absolute inset-0 z-0 scanline pointer-events-none opacity-20" />

      {/* Animated corner frames */}
      <div className="absolute top-20 left-6 w-14 h-14 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-20 right-6 w-14 h-14 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-32 left-6 w-14 h-14 border-l-2 border-b-2 border-primary/30 hidden md:block" />
      <div className="absolute bottom-32 right-6 w-14 h-14 border-r-2 border-b-2 border-primary/30 hidden md:block" />

      {/* Live indicator */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute top-20 left-6 flex items-center gap-2 z-10"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-live animate-pulse-glow" />
        <span className="text-xs font-display font-semibold tracking-widest uppercase text-live">
          Available for Hire
        </span>
      </motion.div>

      {/* Timecode */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute top-20 right-6 z-10 font-mono text-xs text-primary/50 tracking-widest hidden sm:block"
      >
        REC ● 00:00:00:00
      </motion.div>

      {/* Main content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex-1 flex items-center"
      >
        <div className="container mx-auto px-6 pt-28 pb-10">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-center">
            {/* Text column */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Compact photo for mobile */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="lg:hidden mb-6"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-primary/40 shadow-xl shadow-primary/10">
                  <img
                    src={profilePhoto}
                    alt="Mahmoud Fathy Orabi — EVS Operator and Broadcast Technician"
                    className="w-full h-full object-cover"
                    width={112}
                    height={112}
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </motion.div>

              <motion.div
                custom={0}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 mb-6"
              >
                <MapPin size={14} className="text-primary" />
                <span className="text-xs font-medium tracking-wide text-primary">
                  Dubai, United Arab Emirates
                </span>
              </motion.div>

              <motion.h1
                custom={1}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="text-5xl md:text-6xl xl:text-7xl font-display font-bold tracking-tight mb-4 leading-[0.95]"
              >
                <span className="text-foreground">MAHMOUD</span>
                <br />
                <span className="text-gradient">FATHY ORABI</span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="text-sm md:text-base font-display font-medium tracking-wider text-silver uppercase mb-2"
              >
                EVS Operator & Broadcast Technician
              </motion.p>
              <motion.p
                custom={2.5}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="text-xs md:text-sm font-display tracking-wide text-silver/70 uppercase mb-6"
              >
                Replay Specialist | Live Streaming & AV-over-IP | OB Productions
              </motion.p>

              <motion.p
                custom={3}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="max-w-xl text-secondary-foreground/90 leading-relaxed mb-8 text-sm md:text-base"
              >
                Hands-on Broadcast Operations Specialist running EVS replay, live streaming and AV-over-IP for international live sports — World Snooker Championship, Dubai Horse World Cup, World Karate Championship and more.
              </motion.p>

              <motion.div
                custom={4}
                variants={textVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
              >
                <a
                  href="#showreel"
                  className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-md bg-primary text-primary-foreground font-display font-semibold tracking-wide text-sm uppercase transition-all hover:shadow-xl hover:shadow-primary/40 hover:scale-105"
                >
                  <Play size={16} className="transition-transform group-hover:scale-110" />
                  Watch Showreel
                </a>
                <a
                  href="#services"
                  className="px-8 py-3.5 rounded-md border border-silver/30 text-silver font-display font-semibold tracking-wide text-sm uppercase transition-all hover:bg-secondary hover:border-primary/50 hover:text-foreground"
                >
                  What I Deliver
                </a>
                <a
                  href={withBase("Mahmoud_Orabi_CV.pdf")}
                  download="Mahmoud_Orabi_CV.pdf"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-md border border-primary/50 text-primary font-display font-semibold tracking-wide text-sm uppercase transition-all hover:bg-primary/10 hover:border-primary hover:text-foreground"
                >
                  <Download size={16} />
                  Download CV
                </a>
                <a
                  href="#contact"
                  className="px-8 py-3.5 rounded-md border border-border text-muted-foreground font-display font-semibold tracking-wide text-sm uppercase transition-all hover:bg-secondary hover:text-foreground"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>

            {/* Photo column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.4, 0.25, 1] as [number, number, number, number] }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-tr from-primary/50 via-primary/10 to-transparent rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative w-72 h-80 rounded-3xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/10">
                  <img
                    src={profilePhoto}
                    alt="Mahmoud Fathy Orabi — EVS Operator and Broadcast Technician in Dubai"
                    className="w-full h-full object-cover"
                    width={288}
                    height={320}
                    fetchPriority="high"
                    decoding="async"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = "none";
                      setProfileError(true);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                  {/* Name plate */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-display font-bold text-foreground text-sm tracking-wide">M. ORABI</p>
                    <p className="text-[10px] font-display tracking-widest uppercase text-primary">EVS / Live Production</p>
                  </div>
                </div>
                {/* Floating cert chip */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4, duration: 0.5 }}
                  className="absolute -bottom-5 -left-5 flex items-center gap-2 px-4 py-2.5 rounded-lg bg-card/90 backdrop-blur-md border border-primary/30 shadow-lg"
                >
                  <Radio size={14} className="text-primary" />
                  <span className="text-[10px] font-display font-semibold tracking-widest uppercase text-foreground">
                    NDI Certified
                  </span>
                </motion.div>
                {profileError && (
                  <div className="absolute inset-0 rounded-3xl bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Photo unavailable</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.7 }}
        className="relative z-10 border-t border-border/40 bg-background/40 backdrop-blur-md"
      >
        <dl className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-border/30">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center py-5 px-4">
              <dd className="text-2xl md:text-3xl font-display font-bold text-primary leading-none">
                {stat.value}
              </dd>
              <dt className="text-[10px] font-display font-semibold tracking-widest uppercase text-muted-foreground mt-1.5 text-center">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-28 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] font-display tracking-widest text-muted-foreground uppercase">
          Scroll
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown size={20} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
