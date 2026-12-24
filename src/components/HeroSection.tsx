import { ArrowDown, ArrowUpRight, MessageCircle, Play, MapPin } from "lucide-react";
import { useState } from "react";
import { withBase } from "@/lib/media";
import { RATE_LABEL, RATE_NOTE, WHATSAPP_URL } from "@/lib/booking";

const HeroSection = () => {
  const [videoFailed, setVideoFailed] = useState(false);
  return (
    <section id="home" aria-label="Live broadcast services introduction" className="relative overflow-hidden border-b border-border pt-32 pb-12 lg:pt-40 lg:pb-16">
      <div className="absolute inset-0 broadcast-grid opacity-30 pointer-events-none" />
      <div className="site-container relative">
        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-12 items-center">
          <div className="animate-slide-up">
            <p className="section-label"><span className="h-2 w-2 rounded-full bg-primary" /> Independent broadcast operator</p>
            <h1 className="text-[clamp(3.1rem,6.4vw,5.8rem)] leading-[0.98] tracking-tight font-display font-semibold">Your live production.<br /><span className="text-primary">In capable hands.</span></h1>
            <p className="mt-6 text-xl font-medium text-foreground">Live broadcast operation services in Dubai / UAE.</p>
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">EVS replay, CG, teleprompter, streaming and on-site broadcast setup. Book Mahmoud Orabi for a day or your full project.</p>
            <p lang="ar" className="mt-3 text-sm text-silver">خدمات تشغيل البث المباشر في الإمارات</p>
            <div className="mt-7 border-l-2 border-primary pl-5">
              <p className="text-2xl font-display font-semibold">{RATE_LABEL} <span className="text-sm font-body text-muted-foreground">operator rate</span></p>
              <p className="mt-1 text-xs sm:text-sm text-silver leading-relaxed">{RATE_NOTE}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="action-primary"><MessageCircle size={18} /> Book on WhatsApp <ArrowUpRight size={17} /></a>
              <a href="#services" className="action-secondary">Explore services <ArrowDown size={16} /></a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><MapPin size={13} /> Dubai Production City · Live production experience since 2020</p>
          </div>
          <div className="relative min-w-0">
            <div className="flex justify-between py-3 text-[10px] uppercase tracking-[0.2em] font-mono text-silver border-t border-border"><span>Behind the broadcast</span><span className="text-primary">OB / LIVE PRODUCTION</span></div>
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] max-h-[590px] overflow-hidden rounded-sm border border-border bg-card">
              {videoFailed ? <img src={withBase("images/local-hero-background.jpg")} alt="Broadcast production control room" className="h-full w-full object-cover" /> : <video src={withBase("videos/hero-bg.mp4")} poster={withBase("images/local-hero-background.jpg")} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setVideoFailed(true)} className="h-full w-full object-cover" />}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
              <div className="absolute top-4 left-4 h-8 w-8 border-t border-l border-primary/60" /><div className="absolute top-4 right-4 h-8 w-8 border-t border-r border-primary/60" />
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <div><p className="text-[10px] tracking-[0.2em] uppercase text-primary mb-2">Replay. Cue. Route. Deliver.</p><p className="font-display text-2xl font-semibold">Ready for your next show.</p></div>
                <a href="#showreel" aria-label="Watch production showreel" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-foreground/40 bg-background/40 hover:bg-primary hover:text-primary-foreground transition-colors"><Play size={18} /></a>
              </div>
            </div>
            <div className="flex justify-between py-3 text-xs text-muted-foreground"><span>Mahmoud Orabi / orabi.media</span><a href="#showreel" className="text-silver hover:text-primary inline-flex gap-2 items-center">View showreel <ArrowUpRight size={13} /></a></div>
          </div>
        </div>
        <div className="mt-12 pt-5 border-t border-border flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.14em] text-silver"><span>Sports & tournaments</span><span>TV & outside broadcasts</span><span>Conferences & forums</span><span className="lg:ml-auto text-primary">One day or a full project</span></div>
      </div>
    </section>
  );
};
export default HeroSection;
