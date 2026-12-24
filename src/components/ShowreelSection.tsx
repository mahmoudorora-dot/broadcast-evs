import { useRef, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { withBase } from "@/lib/media";
const videos = [
  { src: "videos/showreel-3.mp4", caption: "Production setup & field work", poster: "images/gallery-event-1.jpg" },
  { src: "videos/showreel-4.mp4", caption: "Broadcast operations", poster: "images/gallery-control-room.jpeg" },
  { src: "videos/showreel-5.mp4", caption: "Live event coverage", poster: "images/gallery-event-2.jpg" },
  { src: "videos/showreel-6.mp4", caption: "Behind the scenes", poster: "images/gallery-control-station.jpg" },
  { src: "videos/attached-video-1.mp4", caption: "On-site production", poster: "images/gallery-ob-van.jpg" },
  { src: "videos/20260517_122626.mp4", caption: "Field production highlights", poster: "images/gallery-evs-equipment.jpg" },
];
type Reel = typeof videos[number];
const VideoCard = ({ video, onOpen }: { video: Reel; onOpen: () => void }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const preview = () => { if (ref.current) { ref.current.muted = true; void ref.current.play().catch(() => {}); } };
  const stop = () => ref.current?.pause();
  return <button type="button" aria-label={`Watch ${video.caption}`} onClick={onOpen} onMouseEnter={preview} onMouseLeave={stop} onFocus={preview} onBlur={stop} className="group text-left rounded-sm border border-border overflow-hidden bg-card hover:border-primary/50 transition-colors">
    <div className="aspect-video relative overflow-hidden"><video ref={ref} src={withBase(video.src)} poster={withBase(video.poster)} muted loop playsInline preload="none" aria-hidden="true" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-background/20 group-hover:bg-background/5 transition-colors" /><span className="absolute inset-0 flex justify-center items-center"><span className="h-11 w-11 flex justify-center items-center border border-foreground/60 bg-background/40 backdrop-blur-sm rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"><Play size={17} /></span></span><span className="absolute bottom-3 left-3 font-mono text-[9px] tracking-widest bg-background/70 px-2 py-1 text-silver">MUTED PREVIEW</span></div>
    <span className="p-4 flex items-center justify-between text-sm"><span>{video.caption}</span><ArrowUpRight size={16} className="text-primary" /></span>
  </button>;
};
const ShowreelSection = () => {
  const [selected, setSelected] = useState<Reel | null>(null);
  return <section id="showreel" aria-label="Production showreel" className="site-container pt-16 pb-8"><div className="flex flex-wrap items-end justify-between gap-4 mb-7"><div><p className="section-label">In the field</p><h2 className="font-display text-3xl sm:text-4xl font-semibold">See the work in motion.</h2></div><p className="text-xs text-muted-foreground">Hover to preview · Select to watch · Sound off</p></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{videos.map(video => <VideoCard key={video.src} video={video} onOpen={() => setSelected(video)} />)}</div>
    <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="max-w-5xl w-[calc(100%-2rem)] bg-background p-5 sm:p-8"><DialogTitle>{selected?.caption}</DialogTitle><DialogDescription>Production footage. Playback is muted.</DialogDescription>{selected && <video key={selected.src} src={withBase(selected.src)} autoPlay muted playsInline controls onVolumeChange={e => { e.currentTarget.muted = true; }} className="w-full max-h-[65vh] object-contain rounded-sm" />}</DialogContent></Dialog>
  </section>;
};
export default ShowreelSection;
