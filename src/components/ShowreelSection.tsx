import { useRef, useState } from "react";
import { Play, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { withBase } from "@/lib/media";

// Web-optimized copies + poster frames are generated at build time from the
// originals in public/videos (see scripts/optimize-media.sh). Posters are
// representative frames from each clip itself, so the first image always
// matches the video. All clips are portrait phone footage.
const videos = [
  { src: "videos-optimized/showreel-3.mp4", caption: "Control room & multiviewer wall", poster: "images/posters/showreel-3.jpg", duration: "0:19" },
  { src: "videos-optimized/showreel-2.mp4", caption: "Vision mixer & control panel", poster: "images/posters/showreel-2.jpg", duration: "0:24" },
  { src: "videos-optimized/showreel-4.mp4", caption: "Studio floor & playback position", poster: "images/posters/showreel-4.jpg", duration: "0:06" },
  { src: "videos-optimized/showreel-5.mp4", caption: "Replay & playback workstation", poster: "images/posters/showreel-5.jpg", duration: "0:30" },
  { src: "videos-optimized/showreel-6.mp4", caption: "Live event fireworks finale", poster: "images/posters/showreel-6.jpg", duration: "0:31" },
  { src: "videos-optimized/attached-video-1.mp4", caption: "OB control room on site", poster: "images/posters/attached-video-1.jpg", duration: "0:27" },
  { src: "videos-optimized/20260517_122626.mp4", caption: "Field production control room", poster: "images/posters/20260517_122626.jpg", duration: "0:25" },
];
type Reel = typeof videos[number];

const canHoverPreview = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches;

const VideoCard = ({ video, onOpen }: { video: Reel; onOpen: () => void }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const preview = () => {
    if (!canHoverPreview() || !ref.current) return;
    ref.current.muted = true;
    void ref.current.play().catch(() => {});
  };
  const stop = () => {
    if (!ref.current) return;
    ref.current.pause();
    ref.current.currentTime = 0;
  };
  return (
    <button
      type="button"
      aria-label={`Watch video: ${video.caption}`}
      onClick={() => { stop(); onOpen(); }}
      onMouseEnter={preview}
      onMouseLeave={stop}
      onFocus={preview}
      onBlur={stop}
      className="group text-left rounded-sm border border-border overflow-hidden bg-card hover:border-primary/50 transition-colors"
    >
      <div className="aspect-[3/4] relative overflow-hidden bg-black">
        <video
          ref={ref}
          src={withBase(video.src)}
          poster={withBase(video.poster)}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/20 group-hover:bg-background/5 transition-colors" />
        <span className="absolute inset-0 flex justify-center items-center">
          <span className="h-11 w-11 flex justify-center items-center border border-foreground/60 bg-background/40 backdrop-blur-sm rounded-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <Play size={17} />
          </span>
        </span>
        <span className="absolute bottom-3 right-3 font-mono text-[10px] tracking-widest bg-background/70 px-2 py-1 text-silver">{video.duration}</span>
      </div>
      <span className="p-4 flex items-center justify-between gap-3 text-sm">
        <span>{video.caption}</span>
        <ArrowUpRight size={16} className="text-primary shrink-0" />
      </span>
    </button>
  );
};

const ShowreelSection = () => {
  const [selected, setSelected] = useState<Reel | null>(null);
  return (
    <section id="showreel" aria-label="Production showreel" className="site-container pt-16 pb-8">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <p className="section-label">In the field</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold">See the work in motion.</h2>
        </div>
        <p className="text-xs text-muted-foreground">Hover to preview · Select to watch with sound</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {videos.map(video => (
          <VideoCard key={video.src} video={video} onOpen={() => setSelected(video)} />
        ))}
      </div>
      <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent className="max-w-3xl w-[calc(100%-2rem)] bg-background p-5 sm:p-8">
          <DialogTitle>{selected?.caption}</DialogTitle>
          <DialogDescription>Production footage. Starts muted — use the speaker control for sound.</DialogDescription>
          {selected && (
            <video
              key={selected.src}
              src={withBase(selected.src)}
              poster={withBase(selected.poster)}
              autoPlay
              muted
              playsInline
              controls
              preload="auto"
              aria-label={selected.caption}
              className="mx-auto w-auto max-w-full max-h-[72svh] rounded-sm bg-black"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
export default ShowreelSection;
