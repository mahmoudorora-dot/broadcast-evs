import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/booking";
const links = [{ label: "Services", href: "/#services" }, { label: "Rates", href: "/#rates" }, { label: "Sectors", href: "/#sectors" }, { label: "Booking", href: "/#booking" }, { label: "Selected work", href: "/#events" }, { label: "Insights", href: "/insights" }, { label: "FAQ", href: "/#faq" }];
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-border">
    <nav aria-label="Main navigation" className="site-container flex items-center justify-between h-20 gap-6">
      <a href="/#home" aria-label="orabi.media — home" className="font-display text-2xl font-bold tracking-tight">orabi<span className="text-primary">.</span><span className="font-normal text-silver">media</span></a>
      <div className="hidden lg:flex gap-7 items-center">{links.map(link => <a key={link.href} href={link.href} className="text-xs text-silver hover:text-primary transition-colors">{link.label}</a>)}</div>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex action-secondary text-xs py-2.5">Book a position <ArrowUpRight size={15} /></a>
      <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} className="lg:hidden p-2">{open ? <X size={22} /> : <Menu size={22} />}</button>
    </nav>
    {open && <div id="mobile-navigation" className="lg:hidden border-t border-border bg-background px-6 py-5">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block py-3 text-sm text-silver">{link.label}</a>)}<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="action-primary mt-3">Book on WhatsApp <ArrowUpRight size={16} /></a></div>}
  </header>;
};
export default Navbar;
