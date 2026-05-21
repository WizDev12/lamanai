import { ArrowRight, Star, Shield, Clock, MapPin, Users, Compass } from "lucide-react";
import { AdventureButton } from "./AdventureButton";
import { BookingModal } from "./BookingModal";
import { useState } from "react";
import { Link } from "react-router-dom";
import { OptimizedImage } from "./OptimizedImage";

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToTours = () => {
    const element = document.getElementById("tours");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToGallery = () => {
    const element = document.getElementById("gallery");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openBookingModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic Multi-layer Background */}
      <div className="absolute inset-0">
        {/* Main hero image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat hero-bg"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Column - Hero Text & CTAs */}
          <div className="text-white space-y-6" data-aos="fade-right">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-lime-bright/20 border border-lime-bright/40 rounded-full px-4 py-2 backdrop-blur-sm">
              <Star className="w-4 h-4 text-lime-bright fill-lime-bright" />
              <span className="text-sm text-lime-bright">Rated #1 Cave Tubing in Belize</span>
            </div>

            {/* Main Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-4" style={{ fontWeight: 900 }}>
                Cave Tubing
                <span className="block text-lime-bright drop-shadow-[0_0_30px_rgba(168,196,64,0.8)]">
                  Belize
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 max-w-lg">
                Float through mystical underground rivers in Belize's lush jungle paradise
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <AdventureButton 
                onClick={openBookingModal}
                className="!px-6 !py-3 group"
              >
                Book Your Adventure
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </AdventureButton>
              
              <Link
                to="/tours"
                className="px-6 py-3 bg-white/10 backdrop-blur-md border-2 border-white/40 rounded-xl text-white hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-105 active:scale-95"
              >
                <Compass className="w-5 h-5 text-turquoise-light group-hover:rotate-45 transition-transform duration-300" />
                <span>Discover Our Tours</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-lime-bright rounded-full animate-pulse" />
        </div>
      </div>

      <style>{`
        @keyframes slowZoom {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.15); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }
        
        /* Disable animations on mobile for performance */
        @media (max-width: 1023px) {
          .hero-bg {
            animation: none !important;
            transform: scale(1) !important;
          }
        }
      `}</style>

      {/* Booking Modal */}
      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </section>
  );
}
