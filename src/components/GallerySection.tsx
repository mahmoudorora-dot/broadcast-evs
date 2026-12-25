import { motion } from "framer-motion";
import { Camera, Award, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { withBase } from "@/lib/media";

// Gallery photos are served as WebP copies generated at build time
// (public/images/webp/*.webp, see scripts/optimize-media.sh).
const webp = (name: string) => withBase(`images/webp/${name}.webp`);

const workPhotos = [
  { src: webp("album-signal-ajman"), caption: "THE SIGNAL – Ajman Media Forum 2026 — Teleprompter & CG Operator, personal work experience" },
  { src: webp("album-signal-teleprompter"), caption: "Teleprompter & CG position — THE SIGNAL, Ajman Media Forum 2026, personal work experience" },
  { src: webp("album-switcher-desk"), caption: "Mahmoud at the vision mixer — live production" },
  { src: webp("album-libya-evs"), caption: "EVS operation — Libya military parade production, personal work experience" },
  { src: webp("album-evs-replay"), caption: "EVS replay position — live production" },
  { src: webp("album-teleprompter-studio"), caption: "Teleprompter position — studio production" },
  { src: webp("album-fibre-rack"), caption: "Fibre and SDI cabling — broadcast installation" },
  { src: webp("album-ob-evs"), caption: "Inside the OB truck — EVS and vision mixing" },
  { src: webp("album-stage-screen"), caption: "Stage and LED screen — live event production" },
  { src: webp("gallery-event-1"), caption: "From live productions — general album" },
  { src: webp("gallery-event-2"), caption: "From live productions — general album" },
  { src: webp("gallery-on-air"), caption: "From live productions — general album" },
  { src: webp("gallery-control-room"), caption: "From live productions — general album" },
  { src: webp("gallery-evs-operator"), caption: "From live productions — general album" },
  { src: webp("gallery-evs-equipment"), caption: "From live productions — general album" },
  { src: webp("gallery-stadium"), caption: "From live productions — general album" },
  { src: webp("gallery-ob-van"), caption: "From live productions — general album" },
  { src: webp("gallery-server-room"), caption: "From live productions — general album" },
  { src: webp("gallery-control-station"), caption: "From live productions — general album" },
  { src: webp("gallery-falcon-event"), caption: "From live productions — general album" },
  { src: webp("gallery-headset-selfie"), caption: "From live productions — general album" },
  { src: webp("gallery-evs-remote"), caption: "From live productions — general album" },
  { src: webp("attached-photo-1"), caption: "From live productions — general album" },
  { src: webp("attached-photo-2"), caption: "From live productions — general album" },
  { src: webp("attached-photo-3"), caption: "From live productions — general album" },
  { src: webp("attached-photo-4"), caption: "From live productions — general album" },
  { src: webp("attached-photo-5"), caption: "From live productions — general album" },
];

const albumVideos = [
  { src: withBase("videos/album/album-multiview.mp4"), poster: withBase("images/album/album-multiview-poster.jpg"), caption: "Control Room" },
  { src: withBase("videos/album/album-switcher-stage.mp4"), poster: withBase("images/album/album-switcher-stage-poster.jpg"), caption: "Control Room" },
];

const achievements = [
  {
    src: webp("certificate-mansour"),
    title: "شهادة شكر وتقدير",
    description: "جائزة الشيخ منصور بن زايد للتميز الزراعي – الدورة الرابعة 2025-2026",
  },
  {
    src: webp("badge-zayed-festival"),
    title: "Sheikh Zayed Festival 2025",
    description: "AL Fakhr Exhibition – Partner Badge",
  },
];

const GallerySection = () => {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (key: string, src: string) => {
    console.error("Image failed to load:", src);
    setImageErrors(prev => ({ ...prev, [key]: true }));
  };
  return (
    <section id="gallery" className="py-24 relative">
      <div className="absolute inset-0 broadcast-grid opacity-20 pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        {/* Work Photos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-2">
            <Camera size={24} className="text-primary" />
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              Photo <span className="text-gradient">Album</span>
            </h2>
          </div>
          <div className="w-16 h-1 bg-primary rounded-full mb-4" />
          <p className="text-muted-foreground text-sm mb-10">
            A general album from live productions and broadcast environments — photos are grouped here, separate from the service positions above. <span lang="ar" dir="rtl">ألبوم عام من كواليس الإنتاج والبث المباشر، منفصل عن بوزيشنات الخدمات بالأعلى.</span>
          </p>

          {/* Masonry-style grid */}
          <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {workPhotos.map((photo, i) => {
              const hasError = imageErrors[`work-${i}`];
              return (
                <motion.div
                  key={`${photo.src}-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group relative rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all hover:glow-border break-inside-avoid"
                >
                  <div className="overflow-hidden">
                    {hasError ? (
                      <div className="w-full h-48 bg-muted flex items-center justify-center">
                        <div className="text-center">
                          <AlertTriangle size={24} className="text-muted-foreground mx-auto mb-2 opacity-50" />
                          <p className="text-xs text-muted-foreground">Image unavailable</p>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                        onError={() => handleImageError(`work-${i}`, photo.src)}
                      />
                    )}
                  </div>
                  {!hasError && (
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <span className="text-xs font-display font-semibold text-foreground">{photo.caption}</span>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            {albumVideos.map((video) => (
              <figure key={video.src} className="rounded-lg overflow-hidden border border-border bg-card">
                <video src={video.src} poster={video.poster} controls playsInline preload="metadata" className="w-full aspect-[9/16] object-cover bg-black" />
                <figcaption className="p-3 text-xs text-muted-foreground">{video.caption}</figcaption>
              </figure>
            ))}
          </div>
        </motion.div>

        {/* Achievements & Certificates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <Award size={24} className="text-primary" />
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              Certificates & <span className="text-gradient">Achievements</span>
            </h2>
          </div>
          <div className="w-16 h-1 bg-primary rounded-full mb-4" />
          <p className="text-muted-foreground text-sm mb-10">
            Recognition and accreditations earned throughout the career.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((item, i) => {
              const hasError = imageErrors[`achievement-${item.title}`];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  className="rounded-lg overflow-hidden border border-border bg-card hover:border-primary/50 transition-all hover:glow-border"
                >
                  <div className="aspect-video overflow-hidden bg-background">
                    {hasError ? (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center">
                          <AlertTriangle size={32} className="text-muted-foreground mx-auto mb-2 opacity-50" />
                          <p className="text-xs text-muted-foreground">Image unavailable</p>
                        </div>
                      </div>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        className="w-full h-full object-contain p-2"
                        loading="lazy"
                        onError={() => handleImageError(`achievement-${item.title}`, item.src)}
                      />
                    )}
                  </div>
                  <div className="p-5" lang={/[\u0600-\u06FF]/.test(item.title) ? "ar" : undefined} dir={/[\u0600-\u06FF]/.test(item.title) ? "rtl" : undefined}>
                    <h3 className="font-display font-bold text-foreground mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
