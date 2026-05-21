import { motion } from 'motion/react';
import { Clock, Users, Star, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdventureButton } from './AdventureButton';
import { useState } from 'react';
import { BookingModal } from './BookingModal';
import { OptimizedBackground } from './OptimizedBackground';
import { tours } from '../data/toursData';
import { OptimizedImage } from './OptimizedImage';

export function FeaturedTours() {
  // Filter out disabled tours and select first 3 as featured
  const featuredTours = tours.filter(tour => !tour.disabled).slice(0, 3);
  
  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (tour, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedTour(null);
    setIsModalOpen(false);
  };

  return (
    <section id="tours" className="py-20 bg-gradient-to-b from-orange-50 via-turquoise-50 to-lime-50 relative overflow-hidden">
      {/* Optimized background - replaces 2 heavy animated blur-3xl elements */}
      <OptimizedBackground variant="mixed" opacity={0.4} />
      
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(90,138,45,.15) 35px, rgba(90,138,45,.15) 70px)'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-teal-primary tracking-wider uppercase text-sm font-semibold"
          >
            Popular Adventures
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl text-jungle-fresh mb-4 mt-2"
          >
            Featured Cave Tubing Tours
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-teal-dark/80 max-w-2xl mx-auto"
          >
            Discover our most popular Belize cave tubing and adventure tours
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {featuredTours.map((tour, idx) => (
            <Link key={tour.id} to={`/tours/${tour.slug}`}>
              <motion.article
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                {/* Glass-morphic card container */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  {/* Background image */}
                  <OptimizedImage 
                    src={tour.image}
                    size="card"
                    alt={tour.alt}
                    className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-110"
                    aspectRatio="3/4"
                  />

                  {/* Dark gradient overlay - More dramatic */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-gray-900/40"></div>
                  
                  {/* Add texture overlay for adventure feel */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-dark/30 via-transparent to-orange-primary/20 mix-blend-overlay"></div>

                  {/* Glossy hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-turquoise-primary/30 via-lime-primary/20 to-teal-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Top shine effect */}
                  <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Rating badge - More adventure styled */}
                  <div className="absolute top-4 right-4 bg-gradient-to-br from-orange-primary to-orange-bright backdrop-blur-sm text-white px-3 py-1.5 rounded-full flex items-center gap-1 text-sm border border-orange-bright/60 shadow-[0_4px_20px_rgba(231,118,56,0.4)]">
                    <Star className="w-4 h-4 fill-white drop-shadow-md" />
                    <span>{tour.rating}</span>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <motion.div
                      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 shadow-xl"
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h3 className="text-2xl text-white mb-2">{tour.title}</h3>
                      <p className="text-gray-300 text-sm mb-4">{tour.description}</p>

                      <div className="flex items-center gap-4 mb-4 text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-turquoise-bright" />
                          <span>{tour.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-turquoise-bright" />
                          <span>{tour.groupSize}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/20">
                        <div>
                          <span className="text-3xl text-white">{tour.price}</span>
                          <span className="text-gray-400 text-sm"> /person</span>
                        </div>
                        <AdventureButton className="!px-4 !py-2" onClick={(e) => openModal(tour, e)}>
                          Book
                        </AdventureButton>
                      </div>
                    </motion.div>
                  </div>

                  {/* Animated accent line */}
                  <motion.div
                    className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-turquoise-light via-orange-primary to-turquoise-light"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 + 0.3 }}
                  />
                </div>
              </motion.article>
            </Link>
          ))}
        </div>

        {/* View All Tours CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Link to="/tours">
            <AdventureButton className="!px-8 !py-3 group" showIcon={false}>
              <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
              <span>View All Tours</span>
            </AdventureButton>
          </Link>
        </motion.div>
      </div>

      {/* Booking Modal */}
      {isModalOpen && selectedTour && (
        <BookingModal
          isOpen={isModalOpen}
          tour={selectedTour}
          onClose={closeModal}
        />
      )}
    </section>
  );
}
