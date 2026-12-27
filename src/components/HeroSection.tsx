import { ArrowDown, ArrowUpRight, MessageCircle, MapPin } from "lucide-react";
import { useState } from "react";
import { withBase } from "@/lib/media";
import { RATE_NOTE, WHATSAPP_URL } from "@/lib/booking";

const HeroSection = () => {
  const [videoFailed, setVideoFailed] = useState(false);
  // Respect reduced-motion and data-saver: show the poster frame instead of
  // autoplaying/downloading the background video.
  const [stillOnly] = useState(
    () =>
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)),
  );
  return (
    <section id="home" aria-label="Live broadcast services introduction" className="relative overflow-hidden border-b border-border min-h-[100svh] flex items-end">
      <div className="absolute inset-0">
        {videoFailed || stillOnly ? <img src={withBase("images/posters/hero-bg.jpg")} alt="Live broadcast production control room" className="h-full w-full object-cover" /> : <video src={withBase("videos-optimized/hero-bg.mp4")} poster={withBase("images/posters/hero-bg.jpg")} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} onError={() => setVideoFailed(true)} className="h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>
      <div className="site-container relative pt-36 pb-14 lg:pb-20 w-full min-w-0 overflow-hidden">
        <p className="section-label"><span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> Mahmoud Orabi · Stream, OBS & Screen Operator · Dubai / UAE</p>
        <h1 className="text-[clamp(2.6rem,11vw,7rem)] break-words leading-[1.02] font-display">Mahmoud Orabi<br /><span className="font-accent text-primary">Stream, OBS & Screen Operator, Dubai.</span></h1>
        <p className="mt-6 max-w-2xl text-lg sm:text-xl text-silver leading-relaxed">I'm Mahmoud Orabi, a Dubai-based operator available for freelance bookings: stream operator, OBS operator and screen operator for live events and creator streams, plus full TikTok LIVE / OBS setup and training for creators. EVS replay, CG, teleprompter, installation and signal routing are also available.</p>
        <p lang="ar" dir="rtl" className="mt-3 max-w-2xl text-left text-sm text-silver [unicode-bidi:isolate]">محمود عرابي — مشغّل ستريم و<bdi>OBS</bdi> وشاشات في دبي والإمارات، وضبط بث لصناع المحتوى والتيكتوكرز — أسعار تنافسية، الأسعار عند الطلب</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="action-primary !text-black [&>svg]:text-black" style={{color:"#111111"}}><MessageCircle size={18} /> Book on WhatsApp <ArrowUpRight size={17} /></a>
          <a href="#rates" className="action-secondary">Competitive rates <ArrowDown size={16} /></a>
        </div>
        <p className="mt-5 max-w-xl text-xs sm:text-sm text-muted-foreground leading-relaxed">{RATE_NOTE}</p>
        <div className="mt-12 pt-5 border-t border-foreground/15 flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.16em] text-silver">
          <span className="flex items-center gap-2"><MapPin size={13} className="text-primary" /> Dubai Production City</span>
          <span>Sports & tournaments</span><span>TV & outside broadcasts</span><span>Conferences & forums</span>
          <span className="lg:ml-auto text-primary">Available for freelance bookings · Experience since 2020</span>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
