import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Send, Download } from "lucide-react";
import { withBase } from "@/lib/media";

const contactCards = [
  {
    icon: Phone,
    label: "Phone",
    value: "+971 56 466 9092",
    href: "tel:+971564669092",
  },
  {
    icon: Mail,
    label: "Email",
    value: "Mahmoudorora@gmail.com",
    href: "mailto:Mahmoudorora@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dubai Production City – UAE",
    href: null,
  },
];

const socials = [
  {
    label: "Email Me",
    href: "mailto:Mahmoudorora@gmail.com",
    icon: <Mail size={16} />,
    primary: true,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/971564669092?text=" + encodeURIComponent("Hi Mahmoud, I found orabi.media and would like to check your availability. Date, venue and service: "),
    icon: <MessageCircle size={16} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mahmoud-orabi-0899002a0",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mahmoud.orabi?igsh=MTYzODh6aTg4OWp1Ng==",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@MahmoudOrabiZedan",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const ContactSection = () => {
  return (
    <section id="contact" aria-label="Contact and hire information" className="py-24 bg-card/50 relative overflow-hidden">
      <div className="absolute inset-0 broadcast-grid opacity-10 pointer-events-none" />
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-2">
            <Send size={20} className="text-primary" />
            <span className="text-xs font-display font-semibold tracking-widest uppercase text-primary">
              Available for Hire
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-2">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mb-12" />

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {contactCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group p-6 rounded-lg bg-background border border-border text-center transition-all duration-500 hover:border-primary/50 hover:glow-border hover:-translate-y-1"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <card.icon size={22} className="text-primary" />
                </div>
                <p className="font-display font-semibold text-foreground text-sm mb-1">{card.label}</p>
                {card.href ? (
                  <a href={card.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {card.value}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">{card.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mb-4">
            <a
              href={withBase("Mahmoud_Orabi_CV.pdf")}
              download="Mahmoud_Orabi_CV.pdf"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-display font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
            >
              <Download size={16} /> Download CV (PDF)
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-display font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105 ${
                  s.primary
                    ? "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/25"
                    : "border border-border text-silver hover:bg-secondary hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
