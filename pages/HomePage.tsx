import { ArrowRight, Star, Shield, Clock, MapPin, Users, Compass, ChevronDown } from "lucide-react";
import { BookingModal } from "../components/BookingModal";
import { OptimizedBackground } from "../components/OptimizedBackground";
import { GalleryPreview } from "../components/GalleryPreview";
import { CTASection } from "../components/CTASection";
import { SEO } from "../components/SEO";
import { tours } from "../data/toursData";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Helmet } from "react-helmet-async";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const whyChooseUsReasons = [
  {
    icon: Compass,
    title: "Specialist Lamanai Knowledge",
    description:
      "We operate exclusively in Lamanai and the New River corridor. Our guides know every stone, every species, and every story at this site — because it's the only place we work.",
  },
  {
    icon: Users,
    title: "Maximum 16 Guests",
    description:
      "Small groups mean a better experience at the temples, more wildlife sightings on the river, and a guide who can actually answer your questions rather than shout at a crowd.",
  },
  {
    icon: MapPin,
    title: "New River Boat Access",
    description:
      "Lamanai has no road access. The only way in is by boat up the New River Lagoon — a 90-minute journey through one of the most biodiverse river corridors in Belize.",
  },
  {
    icon: Clock,
    title: "Full-Day & Half-Day Options",
    description:
      "Whether you have a full day or a tighter schedule, we have a tour that fits. Departures from Orange Walk District daily.",
  },
  {
    icon: Shield,
    title: "Licensed & Insured",
    description:
      "Fully licensed by the Belize Tourism Board. All guides are certified and trained. Your safety on the river and at the site is always the first consideration.",
  },
];

const faqs = [
  {
    question: "What is Lamanai?",
    answer:
      "Lamanai is one of the longest-continuously-occupied Maya cities in the ancient world — inhabited for over 3,000 years, from roughly 1500 BCE until the 17th century CE. The name means 'submerged crocodile' in Yucatec Maya, which tells you something about the area. The site sits on the western shore of the New River Lagoon in Orange Walk District, surrounded by living rainforest. Its three major temple complexes — the 33-metre High Temple, the Mask Temple, and the Jaguar Temple — remain largely unexcavated and in remarkable condition.",
  },
  {
    question: "How do you get to Lamanai?",
    answer:
      "By boat. There is no road to Lamanai — the only access is a 90-minute boat journey up the New River Lagoon through narrow jungle waterways. The river transit is genuinely spectacular: crocodiles, howler monkeys, manatees, iguanas, kingfishers, ospreys, herons, and toucans are all regularly seen. The journey to and from the site is as much part of the experience as the ruins themselves.",
  },
  {
    question: "What can I see at the temples?",
    answer:
      "Three major temple groups are open to visitors. The High Temple (N10-43) rises 33 metres above the jungle floor and is climbable — the view from the top is one of the best in Belize. The Mask Temple features two enormous stucco masks of a Maya ruler, each over four metres tall, still partially intact after nearly 2,000 years. The Jaguar Temple has bas-relief jaguar carvings on its lower platform, among the finest surviving Classic-period Maya art in the country.",
  },
  {
    question: "What wildlife is on the New River?",
    answer:
      "American crocodiles are reliably seen sunning on logs along the river banks — Lamanai's name literally references them. West Indian manatees move through the deeper sections of the lagoon. Black howler monkeys crash through the canopy, often directly above the boat. Keel-billed toucans, ospreys, herons, kingfishers, and over 200 additional bird species have been recorded in the corridor. Morelet's crocodiles, black iguanas, and various snake species are also present.",
  },
  {
    question: "How long is the tour and what's included?",
    answer:
      "A full-day Lamanai tour runs approximately 7–8 hours including the return boat journey (around 3 hours on the river total), 2–3 hours at the site with your guide, and time for lunch at the riverside restaurant near the ruins. The tour includes: return boat transport, licensed local guide, site entrance fees, bottled water, and light refreshments. Lunch is at your own cost at the on-site restaurant.",
  },
  {
    question: "How do I book?",
    answer:
      "Use the 'Book Now' button on this page or email us at info@hightemplelamanai.com. We recommend booking at least 48 hours in advance, particularly during peak season (December through April). We'll confirm your booking and send full meeting point details. Groups of 8 or more should contact us directly.",
  },
];

// ─── HOMEPAGE ─────────────────────────────────────────────────────────────────

export function HomePage() {
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false);
  const featuredTours = tours.slice(0, 3);
  const [selectedTour, setSelectedTour] = useState(null);
  const [isToursModalOpen, setIsToursModalOpen] = useState(false);

  const openToursModal = (tour, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedTour(tour);
    setIsToursModalOpen(true);
  };

  const closeToursModal = () => {
    setSelectedTour(null);
    setIsToursModalOpen(false);
  };

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const toggleFaq = (index: number) => setOpenFaqIndex(openFaqIndex === index ? null : index);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "High Temple Lamanai",
    url: "https://www.hightemplelamanai.com",
    image: "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg",
    description: "Expert-guided tours to Lamanai Archaeological Reserve via the New River Lagoon. High Temple, Mask Temple, Jaguar Temple, and wildlife boat journey in Orange Walk District, Belize.",
    email: "info@hightemplelamanai.com",
    address: {
      "@type": "PostalAddress",
      addressCountry: "BZ",
      addressRegion: "Orange Walk District",
      addressLocality: "Belize",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "17.7667",
      longitude: "-88.6667",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "847",
      bestRating: "5",
    },
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>
      <SEO
        title="Lamanai Ruins Tours Belize | High Temple Lamanai — New River Boat & Maya Temples"
        description="Expert-guided tours to Lamanai, one of Belize's greatest Maya sites. Scenic New River boat ride, High Temple climb, Mask Temple, Jaguar Temple, crocodiles and howler monkeys. Orange Walk District."
        canonical="https://www.hightemplelamanai.com"
      />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <OptimizedBackground
          src="https://res.cloudinary.com/dbprf7diz/image/upload/f_auto,q_auto,w_1920/v1765772494/GOPR0543_v86qvz.jpg"
          alt="Lamanai High Temple rising above the jungle canopy"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/40 to-gray-900/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <p className="text-turquoise-light tracking-widest uppercase text-sm mb-4">
              Orange Walk District, Belize
            </p>
            <h1 className="text-5xl sm:text-7xl md:text-8xl text-white mb-6 leading-tight">
              Lamanai
              <span className="block text-3xl sm:text-4xl md:text-5xl" style={{ color: '#c9a84c' }}>
                Belize
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto mb-10">
              3,000 years of Maya history. One river journey to get there.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => setIsHeroModalOpen(true)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl text-base font-bold tracking-wider uppercase"
                style={{
                  background: 'linear-gradient(135deg, #c9a84c 0%, #a07820 100%)',
                  color: '#fff',
                  boxShadow: '0 8px 30px rgba(201,168,76,0.4)',
                }}
              >
                Book a Tour
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-xl text-base font-bold border-2 border-white/50 text-white hover:bg-white/10 transition-colors tracking-wider uppercase"
                >
                  About Lamanai
                  <Compass className="w-5 h-5" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-6">
              The Maya City That Never Stopped
            </h2>
            <p className="text-lg text-teal-dark/80 leading-relaxed mb-6">
              Lamanai sits on the western shore of the New River Lagoon in Orange Walk District — reachable only by a 90-minute boat journey through living rainforest. It was occupied continuously for more than 3,000 years, longer than almost any other Maya city on record. The name means <em>submerged crocodile</em> in Yucatec Maya. The crocodiles are still there.
            </p>
            <p className="text-lg text-teal-dark/80 leading-relaxed">
              At the site, three major temple complexes await: the 33-metre High Temple with panoramic jungle views, the Mask Temple with its 2,000-year-old giant stucco rulers, and the Jaguar Temple with carved bas-relief jaguars. Most of the 950-acre site remains unexcavated. What you see is a fraction of what's here.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED TOURS ── */}
      <section className="py-20 bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">Featured Tours</h2>
            <p className="text-xl text-teal-dark/70 max-w-2xl mx-auto">
              From a full Lamanai day tour to cave tubing and jungle adventures — here's where to start.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredTours.map((tour, idx) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all bg-white"
              >
                <Link to={`/tours/${tour.slug}`}>
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={tour.image}
                      alt={tour.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
                    <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span>{tour.rating}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-xl mb-1">{tour.title}</h3>
                      <p className="text-gray-300 text-xs line-clamp-2">{tour.description}</p>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-jungle-fresh">{tour.price}</span>
                      <span className="text-sm text-teal-dark/60"> /person</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-teal-dark/60">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{tour.duration}</span>
                    </div>
                  </div>
                </Link>
                <div className="px-5 pb-5 flex gap-3">
                  <button
                    onClick={(e) => openToursModal(tour, e)}
                    className="flex-1 py-3 rounded-xl text-sm font-bold text-white transition-all"
                    style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #a07820 100%)' }}
                  >
                    Book Now
                  </button>
                  <Link to={`/tours/${tour.slug}`} className="flex-1">
                    <button className="w-full py-3 rounded-xl text-sm font-bold border-2 border-teal-primary text-teal-primary hover:bg-teal-primary hover:text-white transition-all">
                      View Details
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/tours">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-teal-primary text-teal-primary font-bold hover:bg-teal-primary hover:text-white transition-all"
              >
                View All Tours
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">Why Book With Us</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsReasons.map((reason, idx) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="bg-gradient-to-br from-turquoise-50 to-lime-50 border border-turquoise-primary/10 rounded-2xl p-6 hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ background: 'rgba(201,168,76,0.15)' }}>
                    <Icon className="w-6 h-6" style={{ color: '#c9a84c' }} />
                  </div>
                  <h3 className="text-lg font-bold text-jungle-fresh mb-2">{reason.title}</h3>
                  <p className="text-teal-dark/70 text-sm leading-relaxed">{reason.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURE BLOCK: NEW RIVER ── */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-gray-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'repeating-linear-gradient(135deg, transparent, transparent 30px, rgba(201,168,76,0.1) 30px, rgba(201,168,76,0.1) 31px)'
        }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-turquoise-light tracking-widest uppercase text-sm mb-4">The Journey There</p>
              <h2 className="text-3xl sm:text-4xl mb-6">The New River Boat Ride</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                The New River Lagoon is one of the most biodiverse waterways in Belize. The boat journey to Lamanai takes around 90 minutes each way through narrow jungle corridors where the trees form a canopy overhead and the water runs dark and still beneath you.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Crocodiles sun on every bank. Howler monkeys move through the canopy. Manatees surface occasionally in the deeper lagoon sections. Keel-billed toucans — Belize's national bird — are routine. Ospreys, herons, kingfishers, and snail kites work the edges. By the time you arrive at the Lamanai landing, you've already had an extraordinary wildlife experience.
              </p>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold"
                  style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #a07820 100)', color: '#fff' }}
                >
                  Learn More About Lamanai
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: 'High Temple', value: '33m', sub: 'above the jungle' },
                { label: 'Site Occupation', value: '3,000+', sub: 'years of history' },
                { label: 'Wildlife Species', value: '200+', sub: 'birds on New River' },
                { label: 'Site Area', value: '950+', sub: 'acres of rainforest' },
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold mb-1" style={{ color: '#c9a84c' }}>{stat.value}</div>
                  <div className="text-white font-semibold text-sm">{stat.label}</div>
                  <div className="text-gray-400 text-xs mt-1">{stat.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ── */}
      <GalleryPreview />

      {/* ── FAQ ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">Frequently Asked Questions</h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="border border-turquoise-primary/20 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left px-6 py-5 flex justify-between items-center bg-white hover:bg-turquoise-50/50 transition-colors"
                >
                  <span className="font-semibold text-jungle-fresh pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-turquoise-primary flex-shrink-0 transition-transform duration-300 ${openFaqIndex === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaqIndex === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-5 bg-turquoise-50/30"
                  >
                    <p className="text-teal-dark/80 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm text-teal-dark/60 mt-8">
            More questions?{' '}
            <a href="mailto:info@hightemplelamanai.com" className="text-turquoise-primary hover:underline">
              Email us directly
            </a>
          </p>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTASection />

      {/* Booking Modals */}
      <BookingModal isOpen={isHeroModalOpen} onClose={() => setIsHeroModalOpen(false)} />
      {selectedTour && (
        <BookingModal isOpen={isToursModalOpen} onClose={closeToursModal} tour={selectedTour} />
      )}
    </>
  );
}
