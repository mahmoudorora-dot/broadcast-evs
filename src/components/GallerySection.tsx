import { motion } from "framer-motion";
import { Camera, Award, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { withBase } from "@/lib/media";

const workPhotos = [
  { src: withBase("images/album/album-signal-ajman.jpg"), caption: "THE SIGNAL – Ajman Media Forum 2026 — Teleprompter & CG Operator, personal work experience" },
  { src: withBase("images/album/album-signal-teleprompter.jpg"), caption: "Teleprompter & CG position — THE SIGNAL, Ajman Media Forum 2026, personal work experience" },
  { src: withBase("images/album/album-switcher-desk.jpg"), caption: "Mahmoud at the vision mixer — live production" },
  { src: withBase("images/album/album-libya-evs.jpg"), caption: "EVS operation — Libya military parade production, personal work experience" },
  { src: withBase("images/album/album-evs-replay.jpg"), caption: "EVS replay position — live production" },
  { src: withBase("images/album/album-teleprompter-studio.jpg"), caption: "Teleprompter position — studio production" },
  { src: withBase("images/album/album-fibre-rack.jpg"), caption: "Fibre and SDI cabling — broadcast installation" },
  { src: withBase("images/album/album-ob-evs.jpg"), caption: "Inside the OB truck — EVS and vision mixing" },
  { src: withBase("images/album/album-stage-screen.jpg"), caption: "Stage and LED screen — live event production" },
  { src: withBase("images/gallery-event-1.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-event-2.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-on-air.jpeg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-control-room.jpeg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-evs-operator.jpeg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-evs-equipment.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-stadium.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-ob-van.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-server-room.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-control-station.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-falcon-event.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-headset-selfie.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/gallery-evs-remote.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/attached-photo-1.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/attached-photo-2.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/attached-photo-3.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/attached-photo-4.jpg"), caption: "From live productions — general album" },
  { src: withBase("images/attached-photo-5.jpg"), caption: "From live productions — general album" },
];

const albumVideos = [
  { src: withBase("videos/album/album-multiview.mp4"), poster: withBase("images/album/album-multiview-poster.jpg"), caption: "Multiviewer wall and vision mixer — live production" },
  { src: withBase("videos/album/album-switcher-stage.mp4"), poster: withBase("images/album/album-switcher-stage-poster.jpg"), caption: "Vision mixing for a live stage event" },
];

const achievements = [
  {
    src: withBase("images/certificate-mansour.jpg"),
    title: "شهادة شكر وتقدير",
    description: "جائزة الشيخ منصور بن زايد للتميز الزراعي – الدورة الرابعة 2025-2026",
  },
  {
    src: withBase("images/badge-zayed-festival.jpg"),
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
