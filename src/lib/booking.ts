import { z } from "zod";

export const WHATSAPP_URL = "https://wa.me/971564669092";
export const EMAIL = "Mahmoudorora@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/mahmoud-orabi-0899002a0";
export const DAY_RATE = 1000;
export const RATE_LABEL = "AED 1,000 / day";
export const RATE_NOTE = "Excluding laptop/equipment. Equipment charged separately if required.";
export const services = [
  { id: "evs", title: "EVS replay operation", description: "Frame-accurate replay for live sports. Slow-motion, highlights and clip creation on EVS XT2/XT3 and LSM-VIA.", tags: ["EVS XT2 / XT3", "LSM-VIA", "Highlights"] },
  { id: "cg", title: "CG and screen operation", description: "On-screen graphics and presentation screen operation for live events, conferences and forums.", tags: ["On-screen graphics", "Presentation screens"] },
  { id: "teleprompter", title: "Teleprompter operation", description: "Script preparation, cueing and paced scrolling, working with presenters and the production team throughout the show.", tags: ["Presenter support", "Live cueing"] },
  { id: "streaming", title: "Live streaming and playback", description: "Live streaming over RTMP and reliable media playback, using vMix, OBS, Wirecast and Resolume.", tags: ["vMix / OBS", "Wirecast", "Resolume", "RTMP"] },
  { id: "rigging", title: "Full broadcast installation and rigging", description: "Camera-to-CCU fibre runs, SDI distribution, converters and complete cabling for major events and world championships.", tags: ["Camera-to-CCU", "SDI / fibre", "Complete cabling"] },
  { id: "routing", title: "Signal routing and fault isolation", description: "SDI/fibre routing and Layer-1 diagnostics to isolate signal faults. NDI basics, with developing AV-over-IP capability.", tags: ["Signal routing", "Layer-1 diagnostics", "NDI basics"] },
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
  const message = `Hi Mahmoud, I'd like to check availability for broadcast operation services.\n\nService: ${service.title}\nEvent date: ${data.date}\nVenue / emirate: ${data.venue}\n\nOperator rate: ${RATE_LABEL}\n${RATE_NOTE}\n\nPlease confirm availability, tasks and any equipment requirements. I understand this is a booking enquiry, not a confirmed booking.`;
  return { message, whatsapp: `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`, email: `mailto:${EMAIL}?subject=${encodeURIComponent("Broadcast booking enquiry")}&body=${encodeURIComponent(message)}` };
}
