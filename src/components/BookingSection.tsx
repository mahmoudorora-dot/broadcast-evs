import { useEffect, useState } from "react";
import { MessageCircle, ArrowUpRight, Mail, Check } from "lucide-react";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { services, ServiceId, bookingSchema, createBooking, todayInUAE, EMAIL, RATE_LABEL, RATE_NOTE } from "@/lib/booking";
import SectionHeading from "./SectionHeading";
const steps = [
  { title: "Send your brief", text: "Share your date, venue and event type. Let me know which service you need." },
  { title: "Confirm the details", text: "You and I agree the tasks, schedule and any laptop or equipment requirements directly." },
  { title: "Booking confirmed", text: "Your booking is confirmed directly once availability and the scope are agreed." },
];
const BookingSection = ({ service, onSelect }: { service: ServiceId | ""; onSelect: (value: ServiceId) => void }) => {
  const [date, setDate] = useState("");
  const [venue, setVenue] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState<ReturnType<typeof createBooking> | null>(null);
  useEffect(() => { setPrepared(null); }, [service]);
  const invalidate = () => setPrepared(null);
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const input = { service, date, venue };
    const result = bookingSchema().safeParse(input);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map(issue => [issue.path[0], issue.message])));
      setPrepared(null);
      return;
    }
    setErrors({});
    setPrepared(createBooking(input));
  };
  return <section id="booking" aria-label="Booking steps and enquiry builder" className="section-space site-container">
    <SectionHeading number="04" label="From brief to broadcast" title="Let's get your show on the calendar." description="A simple enquiry, a clear scope, then a confirmed booking. No automated reservations — you speak directly with Mahmoud." />
    <div className="grid md:grid-cols-3 gap-6 mb-12">{steps.map((step, i) => <div key={step.title} className="flex gap-4"><span className="font-mono text-xs text-primary border border-primary/30 bg-primary/5 h-8 w-8 shrink-0 flex items-center justify-center rounded-full">0{i + 1}</span><div><h3 className="font-display text-xl font-semibold">{step.title}</h3><p className="text-sm text-muted-foreground mt-2 leading-relaxed">{step.text}</p></div></div>)}</div>
    <div className="grid lg:grid-cols-[0.8fr_1.2fr] border border-border rounded-md overflow-hidden">
      <div className="relative bg-card p-7 sm:p-10 border-b lg:border-b-0 lg:border-r border-border">
        <p className="section-label">Booking enquiry</p><h3 className="text-3xl sm:text-4xl font-display font-semibold">Build your enquiry.</h3>
        <p className="text-sm text-muted-foreground leading-relaxed mt-4">Choose your position or service, date and venue. Your details become a ready-to-send WhatsApp message.</p>
        <div className="mt-8 pt-6 border-t border-border"><p className="text-3xl font-display text-primary">{RATE_LABEL}</p><p className="text-sm text-silver mt-2">All prices are listed in one place — see the <a href="#rates" className="text-primary underline underline-offset-4">rate card</a>. Equipment or additional crew can be arranged on request, by quotation.</p><p className="text-sm text-silver mt-2 leading-relaxed">{RATE_NOTE}</p></div>
        <p className="mt-8 text-xs text-muted-foreground flex items-start gap-2"><Check size={15} className="shrink-0 text-primary" /> Availability and scope confirmed before booking.</p>
      </div>
      <form onSubmit={submit} noValidate className="p-7 sm:p-10 bg-background min-w-0">
        <div className="space-y-5">
          <div><label htmlFor="booking-service" className="form-label">Service / position</label><Select value={service} onValueChange={(value: ServiceId) => { onSelect(value); invalidate(); }}><SelectTrigger id="booking-service" aria-invalid={!!errors.service} aria-describedby={errors.service ? "service-error" : undefined} className="h-12"><SelectValue placeholder="Choose a service / position" /></SelectTrigger><SelectContent>{services.map(item => <SelectItem key={item.id} value={item.id}>{item.title}</SelectItem>)}</SelectContent></Select>{errors.service && <p id="service-error" className="form-error">{errors.service}</p>}</div>
          <div className="grid sm:grid-cols-2 gap-5"><div><label htmlFor="booking-date" className="form-label">Event date (dd/mm/yyyy)</label><input id="booking-date" type="date" min={todayInUAE()} value={date} onChange={e => { setDate(e.target.value); invalidate(); }} aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-error" : undefined} className="form-input" />{errors.date && <p id="date-error" className="form-error">{errors.date}</p>}</div><div><label htmlFor="booking-venue" className="form-label">Venue / emirate</label><input id="booking-venue" value={venue} maxLength={160} placeholder="Venue name, Dubai" onChange={e => { setVenue(e.target.value); invalidate(); }} aria-invalid={!!errors.venue} aria-describedby={errors.venue ? "venue-error" : undefined} className="form-input" />{errors.venue && <p id="venue-error" className="form-error">{errors.venue}</p>}</div></div>
          <button type="submit" className="action-primary w-full justify-center"><MessageCircle size={18} /> Prepare WhatsApp enquiry <ArrowUpRight size={17} /></button>
          <p className="text-xs text-muted-foreground leading-relaxed">This prepares a message only. Nothing is sent until you choose to send it in WhatsApp. Include your event type and schedule when sending.</p>
        </div>
        {prepared && <div role="status" className="mt-6 p-5 bg-card border border-primary/30 rounded-md"><h4 className="font-display text-xl font-semibold">Your enquiry is ready</h4><p className="mt-3 whitespace-pre-line break-words text-xs leading-relaxed text-silver">{prepared.message}</p><a href={prepared.whatsapp} target="_blank" rel="noopener noreferrer" className="action-primary mt-5 w-full justify-center">Continue to WhatsApp <ArrowUpRight size={16} /></a><a href={prepared.email} className="inline-flex items-center gap-2 text-xs text-silver mt-4 hover:text-primary"><Mail size={14} /> Send this enquiry by email instead</a></div>}
        <a href={`mailto:${EMAIL}`} className="inline-flex gap-2 items-center text-xs sm:text-sm text-muted-foreground hover:text-primary mt-6 break-all"><Mail size={15} className="shrink-0" /> Prefer email? {EMAIL}</a>
      </form>
    </div>
  </section>;
};
export default BookingSection;
