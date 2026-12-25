import { useState } from "react";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AudienceSection from "@/components/AudienceSection";
import RateCardSection from "@/components/RateCardSection";
import BookingSection from "@/components/BookingSection";
import EventsSection from "@/components/EventsSection";
import ShowreelSection from "@/components/ShowreelSection";
import FilmStripSlider from "@/components/FilmStripSlider";
import FaqSection from "@/components/FaqSection";
import InsightsSection from "@/components/InsightsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import { ServiceId, WHATSAPP_URL } from "@/lib/booking";
const Index = () => {
  const [service, setService] = useState<ServiceId | "">("");
  return <MotionConfig reducedMotion="user"><div className="min-h-screen bg-background">
    <a href="#main-content" className="skip-link">Skip to main content</a><Navbar />
    <main id="main-content"><HeroSection /><ServicesSection onSelect={setService} /><RateCardSection onSelect={setService} /><AudienceSection /><BookingSection service={service} onSelect={setService} /><EventsSection /><ShowreelSection /><FilmStripSlider /><InsightsSection /><FaqSection /><AboutSection /></main>
    <Footer />
    <div className="mobile-booking lg:hidden fixed inset-x-0 bottom-0 z-40 bg-background/95 backdrop-blur-xl border-t border-border px-4 pt-3"><div className="flex gap-2"><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="action-primary flex-1 justify-center"><MessageCircle size={18} /> Book on WhatsApp<ArrowUpRight size={16} /></a><a href="#rates" className="action-secondary justify-center whitespace-nowrap">Rates by position</a></div></div>
  </div></MotionConfig>;
};
export default Index;
