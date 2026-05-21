import { Mail, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { AdventureButton } from './AdventureButton';
import { useState } from 'react';
import { BookingModal } from './BookingModal';

export function CTASection() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden">
      <div
        className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full blur-3xl opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(26, 184, 168, 0.25) 0%, rgba(201,168,76,0.15) 50%, transparent 70%)'
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(201,168,76,0.25) 0%, rgba(45, 95, 93, 0.2) 50%, transparent 70%)'
        }}
      />

      <div className="absolute inset-0 opacity-20" style={{
        background: 'repeating-conic-gradient(from 45deg at 50% 0%, transparent 0deg 5deg, rgba(201,168,76,0.08) 5deg 10deg)'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <div data-aos="fade-right">
            <span className="text-turquoise-light tracking-wider uppercase text-sm">
              Ready to Explore?
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl text-white mt-4 mb-6">
              Book Your Lamanai Adventure Today
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Climb the High Temple. Watch crocodiles slide off the riverbank. Hear howler monkeys in the canopy above 3,000-year-old stone. Lamanai doesn't disappoint.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <AdventureButton className="!px-8 !py-4 w-full sm:w-auto" onClick={() => setIsBookingModalOpen(true)} showIcon={false}>
                <Calendar className="w-5 h-5" />
                Book Your Tour
              </AdventureButton>
              <a href="mailto:info@hightemplelamanai.com">
                <button className="px-8 py-4 bg-gray-900/70 border-2 border-turquoise-light/50 rounded-xl text-white hover:bg-gray-900/90 transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto hover:scale-105 active:scale-95">
                  <Mail className="w-5 h-5" />
                  Email Us
                </button>
              </a>
            </div>
          </div>

          {/* Right side - Contact cards */}
          <div data-aos="fade-left" data-aos-delay="200" className="space-y-6">
            {/* Email card */}
            <div className="relative bg-gradient-to-br from-gray-900/80 to-teal-dark/50 border border-turquoise-light/30 rounded-2xl p-6 shadow-[0_8px_40px_rgba(26,184,168,0.3)] overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-tr from-turquoise-primary/10 via-transparent to-jungle-fresh/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex items-start gap-4">
                <div className="w-12 h-12 bg-turquoise-primary/30 border border-turquoise-light/40 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(26,184,168,0.3)]">
                  <Mail className="w-6 h-6 text-turquoise-light" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl text-white mb-2">Email Us</h3>
                  <p className="text-gray-400 mb-2">We respond within a few hours</p>
                  <a href="mailto:info@hightemplelamanai.com" className="text-turquoise-light hover:text-turquoise-bright transition-colors break-all">
                    info@hightemplelamanai.com
                  </a>
                </div>
              </div>
            </div>

            {/* Location card */}
            <div className="relative bg-gradient-to-br from-gray-900/80 to-teal-dark/50 border border-turquoise-light/30 rounded-2xl p-6 shadow-[0_8px_40px_rgba(26,184,168,0.3)] overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute inset-0 bg-gradient-to-tr from-turquoise-primary/10 via-transparent to-forest-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex items-start gap-4">
                <div className="w-12 h-12 bg-turquoise-primary/30 border border-turquoise-light/40 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(26,184,168,0.3)]">
                  <MapPin className="w-6 h-6 text-turquoise-light" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl text-white mb-2">Our Base</h3>
                  <p className="text-gray-400 mb-2">Orange Walk District, Belize</p>
                  <Link to="/location" className="text-turquoise-light hover:text-turquoise-bright transition-colors">
                    Get Directions
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom notice */}
        <div data-aos="fade-up" data-aos-delay="400" className="mt-16 text-center">
          <div className="inline-block bg-gray-800/60 border border-turquoise-light/20 rounded-2xl px-8 py-4 shadow-xl">
            <p className="text-gray-300">
              <span style={{ color: '#c9a84c' }}>Small groups only</span> — maximum 16 guests per tour •{' '}
              <span style={{ color: '#c9a84c' }}>Free cancellation</span> up to 24 hours before departure
            </p>
          </div>
        </div>
      </div>
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </section>
  );
}
