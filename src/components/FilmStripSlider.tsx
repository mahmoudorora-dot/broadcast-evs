import { useState } from "react";
import { Pause, Play, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { withBase } from "@/lib/media";
const photos = [
  { src: "images/gallery-event-1.jpg", caption: "At the production desk" },
  { src: "images/gallery-event-2.jpg", caption: "Live event operation" },
  { src: "images/gallery-control-room.jpeg", caption: "In the control room" },
  { src: "images/gallery-evs-equipment.jpg", caption: "EVS replay systems" },
  { src: "images/gallery-ob-van.jpg", caption: "Outside broadcast setup" },
  { src: "images/gallery-control-station.jpg", caption: "Production workstation" },
  { src: "images/gallery-evs-remote.jpg", caption: "Replay control" },
  { src: "images/gallery-headset-selfie.jpg", caption: "On location" },
];
const FilmStripSlider = () => {
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<typeof photos[number] | null>(null);
  return <section aria-label="Behind the scenes photo strip" className="py-12 overflow-hidden">
    <div className="site-container flex justify-between gap-4 items-center mb-5"><h3 className="font-display text-xl text-silver">Behind the broadcast</h3><button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play photo strip" : "Pause photo strip"} className="p-2 border border-border rounded-sm text-silver hover:text-primary">{paused ? <Play size={15} /> : <Pause size={15} />}</button></div>
    <div className={`film-strip ${paused || selected ? "is-paused" : ""}`}><div className="film-track">{[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 gap-3 pr-3">{photos.map(photo => <button type="button" tabIndex={copy === 1 ? -1 : 0} key={`${copy}-${photo.src}`} aria-label={`Preview photo: ${photo.caption}`} onClick={() => setSelected(photo)} className="film-frame group"><img src={withBase(photo.src)} alt={copy === 0 ? photo.caption : ""} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-background/90 to-transparent text-xs text-foreground flex justify-between gap-3">{photo.caption}<Maximize2 size={13} /></span></button>)}</div>)}</div></div>
    <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="max-w-4xl w-[calc(100%-2rem)] p-5 sm:p-8"><DialogTitle>{selected?.caption}</DialogTitle><DialogDescription>Behind-the-scenes production photography.</DialogDescription>{selected && <img src={withBase(selected.src)} alt={selected.caption} className="max-h-[65vh] w-full object-contain" />}</DialogContent></Dialog>
  </section>;
};
export default FilmStripSlider;
