import { z } from "zod";

export const WHATSAPP_URL = "https://wa.me/971564669092?text=" + encodeURIComponent("Hi Mahmoud, I found orabi.media and would like to check your availability for a broadcast / streaming booking. Date, venue and service: ");
export const EMAIL = "Mahmoudorora@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/mahmoud-orabi-0899002a0";
export const RATE_LABEL = "Competitive rates";
export const RATE_NOTE = "Competitive rates — contact me for a quote based on position, hours, location and equipment. Equipment is charged separately.";
export const services = [
  { id: "streaming", title: "Stream Operator — Live Streaming", rate: "Competitive rate — ask for a quote", description: "Stream operation for live events and creator streams in Dubai / UAE: vMix, OBS, Wirecast and Resolume, RTMP streaming, scenes, audio and playback checked before and during the show.", tags: ["vMix / OBS", "Wirecast", "Resolume", "RTMP"], image: "images/gallery-on-air.jpeg", landing: "/stream-operator-dubai/" },
  { id: "obs", title: "OBS Operator", rate: "Competitive rate — ask for a quote", description: "OBS operation for live shows and creator streams in Dubai / UAE: scenes, sources, camera and audio, TikTok LIVE and multi-platform output, remote or on-site. Setup and training available.", tags: ["OBS operator", "TikTok LIVE", "Remote · UAE / Saudi"], image: "images/gallery-on-air.jpeg", landing: "/obs-operator-dubai/", descriptionAr: "تشغيل OBS للعروض المباشرة وبث صناع المحتوى في دبي والإمارات: مشاهد ومصادر وكاميرا وصوت وTikTok LIVE وبث متعدد المنصات، عن بُعد أو حضوري. الإعداد والتدريب متاحان." },
  { id: "cg", title: "Screen Operator — CG & Screens", rate: "Competitive rate — ask for a quote", description: "Screen operation in Dubai / UAE for LED walls, presentation screens and CG graphics at live events, conferences and forums, cued to the running order.", tags: ["On-screen graphics", "Presentation screens"], image: "images/gallery-control-station.jpg", landing: "/screen-operator-dubai/" },
  { id: "setup", title: "Full Streaming Setup — TikTok LIVE & OBS", rate: "Competitive rate — ask for a quote", description: "Complete streaming setup for individuals and companies, tailored to your devices, internet speed and cameras: OBS scenes and sources, camera, microphone and lighting guidance, bitrate matched to your connection, multi-platform output and TikTok LIVE requirements. Competitive rates — contact me for a quote. Remote, on-site or home visit across the UAE; home visits and company setups by quotation. Final price after assessment of devices, internet, cameras and platforms.", tags: ["TikTok LIVE", "OBS setup", "Creators & companies"], image: "images/gallery-on-air.jpeg", landing: "/obs-tiktok-live-setup-uae/", descriptionAr: "إعداد بث كامل للأفراد والشركات حسب أجهزتك وسرعة الإنترنت والكاميرات: مشاهد ومصادر OBS، إرشاد الكاميرا والمايك والإضاءة، وbitrate مناسب لاتصالك، وبث متعدد المنصات ومتطلبات TikTok LIVE. أسعار تنافسية — تواصل معي لعرض سعر. عن بُعد أو زيارة منزلية داخل الإمارات؛ الزيارات المنزلية وإعدادات الشركات بعرض سعر. السعر النهائي بعد تقييم الأجهزة والإنترنت والكاميرات والمنصات." },
  { id: "training", title: "Streaming Training for Creators", rate: "Competitive rate — ask for a quote", description: "Practical training in Arabic and English for gaming streamers, TikTokers and creators: OBS, TikTok LIVE and streaming tools, initial settings for your setup, and how to run your stream confidently. Competitive rates — contact me for a quote. Remote sessions for the UAE, Saudi Arabia and beyond, or home visits inside the UAE by quotation. Final price after assessment of devices, internet, cameras and platforms.", tags: ["OBS training", "TikTok LIVE", "Arabic · Remote"], image: "images/gallery-event-1.jpg", landing: "/obs-tiktok-live-setup-uae/", descriptionAr: "تدريب عملي بالعربية والإنجليزية للجيمنج ستريمرز والتيكتوكرز وصناع المحتوى على OBS وTikTok LIVE وأدوات البث والإعدادات الأولية وتشغيل البث بثقة. أسعار تنافسية — تواصل معي لعرض سعر. جلسات عن بُعد للإمارات والسعودية وغيرها، أو زيارات منزلية داخل الإمارات بعرض سعر. السعر النهائي بعد تقييم الأجهزة والإنترنت والكاميرات والمنصات." },
  { id: "evs", title: "EVS Replay Operator", rate: "Competitive rate — ask for a quote", description: "Frame-accurate replay for live sports. Slow-motion, highlights and clip creation on EVS XT2/XT3 and LSM-VIA.", tags: ["EVS XT2 / XT3", "LSM-VIA", "Highlights"], image: "images/gallery-evs-operator.jpeg", landing: "/evs-operator-dubai/" },
  { id: "routing", title: "Signal Routing & Fault Isolation", rate: "Competitive rate — ask for a quote", description: "SDI/fibre routing and Layer-1 diagnostics to isolate signal faults. NDI workflows and AV-over-IP signal paths.", tags: ["Signal routing", "Layer-1 diagnostics", "NDI workflows"], image: "images/gallery-server-room.jpg" },
  { id: "rigging", title: "Broadcast Installation & Rigging", rate: "Competitive rate — ask for a quote", description: "Camera-to-CCU fibre runs, SDI distribution, converters and complete cabling for major events and world championships.", tags: ["Camera-to-CCU", "SDI / fibre", "Complete cabling"], image: "images/gallery-ob-van.jpg" },
  { id: "teleprompter", title: "Teleprompter Operator", rate: "Competitive rate — ask for a quote", description: "Script preparation, cueing and paced scrolling, working with presenters and the production team throughout the show.", tags: ["Presenter support", "Live cueing"], image: "images/gallery-event-2.jpg" },
  { id: "equipment", title: "Equipment Arrangement", rate: "Competitive rate — ask for a quote", description: "I can help arrange camera and broadcast equipment through my contacts when your production needs it.", tags: ["Cameras", "Broadcast kit", "On request"], image: "images/gallery-evs-equipment.jpg" },
  { id: "crew", title: "Additional Crew Arrangement", rate: "Competitive rate — ask for a quote", description: "More than one position to fill? I can help arrange additional experienced crew through my contacts for multi-position productions.", tags: ["Multi-position", "Additional crew", "On request"], image: "images/gallery-control-room.jpeg" },
] as const;
export type ServiceId = typeof services[number]["id"];
const serviceIds = services.map(service => service.id) as [ServiceId, ...ServiceId[]];
export function todayInUAE(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const value = (type: string) => parts.find(part => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}
export function bookingSchema(today = todayInUAE()) {
  return z.object({
    service: z.enum(serviceIds, { errorMap: () => ({ message: "Please choose a service." }) }),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose an event date.").refine(value => {
      const parsed = new Date(`${value}T00:00:00Z`);
      return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
    }, "Please choose a valid date.").refine(value => value >= today, "Please choose today or a future date."),
    venue: z.string().trim().min(2, "Please enter the venue and emirate.").max(160, "Keep the venue under 160 characters.").regex(/^[\p{L}\p{N}\p{M}\s.,'’()&/+\-]+$/u, "Use letters, numbers and simple punctuation for the venue.").refine(value => !/[\r\n\t]/.test(value), "Enter the venue on one line."),
  });
}
export type BookingInput = { service: string; date: string; venue: string };
export function createBooking(input: BookingInput, today = todayInUAE()) {
  const data = bookingSchema(today).parse(input);
  const service = services.find(item => item.id === data.service)!;
  const message = `Hi Mahmoud, I'd like to check availability for broadcast operation services.\n\nService / position: ${service.title}\nEvent date: ${data.date}\nVenue / emirate: ${data.venue}\n\n${RATE_NOTE}\n\nPlease confirm your availability, tasks and any equipment or crew requirements. I understand this is a booking enquiry, not a confirmed booking.`;
  return { message, whatsapp: `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, email: `mailto:${EMAIL}?subject=${encodeURIComponent("Broadcast booking enquiry")}&body=${encodeURIComponent(message)}` };
}
