import { Clock, Users, Star, Check, ArrowRight } from 'lucide-react';
import { AdventureButton } from './AdventureButton';
import { useState } from 'react';
import { BookingModal } from './BookingModal';
import { Link } from 'react-router-dom';
import { tours } from '../data/toursData';
import { OptimizedImage } from './OptimizedImage';
import { OptimizedBackground } from './OptimizedBackground';
import { motion } from 'framer-motion';

export function Tours() {
  const activeTours = tours.filter(tour => !tour.disabled);

  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openToursModal = (tour, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTour(null);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-turquoise-50/50 to-lime-50/30 relative overflow-hidden">
      <OptimizedBackground variant="mixed" opacity={0.3} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTours.map((tour) => (
            <Link key={tour.id} to={`/tours/${tour.slug}`}>
              <article className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-[4/5] relative">
                  <OptimizedImage
                    src={tour.image}
                    size="card"
                    alt={tour.alt}
                    className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-110"
                    aspectRatio="4/5"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />

                  {/* Rating badge */}
                  {/* <div className="absolute top-4 right-4 bg-orange-primary text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm border border-orange-bright/50">
                    <Star className="w-4 h-4 fill-white" />
                    <span>{tour.rating}</span>
                  </div> */}

                  {/* New card bottom panel */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <motion.div
                      className="rounded-xl p-4 shadow-xl"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        backdropFilter: "blur(18px)",
                        border: "1px solid rgba(255,255,255,0.1)"
                      }}
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.28 }}
                    >
                      <h3 className="text-xl text-white mb-1.5 font-semibold leading-snug">{tour.title}</h3>
                      <p className="text-white text-sm mb-4 leading-relaxed line-clamp-2">{tour.description}</p>

                      <div className="flex items-center justify-between pt-3.5 border-t border-white/15">
                        <div className="leading-none">
                          <span
                            className="font-bold text-white"
                            style={{ fontSize: "clamp(16px, 2.5vw, 22px)" }}
                          >
                            {tour.price}
                          </span>
                          <span className="text-gray-400 text-xs ml-1">/person</span>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.06 }}
                          whileTap={{ scale: 0.94 }}
                          onClick={(e) => openToursModal(tour, e)}
                          className="inline-flex items-center gap-1.5 rounded-lg text-xs font-bold tracking-wider uppercase"
                          style={{
                            background: "linear-gradient(135deg, #a8c440 0%, #6e9c1a 100%)",
                            color: "#fff",
                            boxShadow: "0 4px 16px rgba(168,196,64,0.38)",
                            letterSpacing: "0.08em",
                            padding: "clamp(12px, 2vw, 18px)"
                          }}
                          aria-label={`Book ${tour.title}`}
                        >
                          Book Now
                          <ArrowRight className="w-3 h-3" />
                        </motion.button>
                      </div>
                    </motion.div>
                  </div>

                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>

      {isModalOpen && selectedTour && (
        <BookingModal isOpen={isModalOpen} tour={selectedTour} onClose={closeModal} />
      )}
    </section>
  );
}
