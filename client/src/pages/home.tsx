import { useState } from "react";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Pricing from "@/components/pricing";
import Stats from "@/components/stats";
import Process from "@/components/process";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";
import BookingModal from "@/components/booking-modal";
import BackToTop from "@/components/back-to-top";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleBookingClick = (service?: string) => {
    if (service) setSelectedService(service);
    setIsBookingOpen(true);
  };

  return (
    <div className="relative overflow-hidden">
      <Hero onBookingClick={handleBookingClick} />
      <Services onBookingClick={handleBookingClick} />
      <Pricing onBookingClick={handleBookingClick} />
      <Stats />
      <Process />
      <Testimonials />
      <Footer onBookingClick={handleBookingClick} />
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)}
        initialService={selectedService}
      />
      <BackToTop />
    </div>
  );
}
