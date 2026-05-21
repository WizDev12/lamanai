import { ArrowRight, MapPin, Image } from 'lucide-react';
import { Link } from 'react-router';
import { AdventureButton } from './AdventureButton';
import { TropicalDecor } from './TropicalDecor';
import { motion } from 'framer-motion';
import { OptimizedImage } from './OptimizedImage';
import { tourGalleries } from '../data/galleryData';

// Get first 4 tour galleries with their cover images
const previewImages = tourGalleries.slice(0, 4).map(tour => ({
  url: tour.coverImage,
  alt: tour.description,
  title: tour.title,
  slug: tour.slug
}));

export function GalleryPreview() {
  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative overflow-hidden">
      {/* Tropical decorations */}
      <TropicalDecor position="top-left" size="lg" />
      <TropicalDecor position="bottom-right" size="md" />
      
      {/* Vibrant background elements - sunny jungle colors */}
      <div
        className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(168, 196, 64, 0.3) 0%, rgba(26, 184, 168, 0.25) 50%, transparent 70%)'
        }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, rgba(231, 118, 56, 0.25) 50%, transparent 70%)'
        }}
      />
      
      {/* Jungle texture overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(90,138,45,0.2) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(26,184,168,0.2) 0%, transparent 50%)'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span
            data-aos="fade-up"
            className="text-teal-primary tracking-wider uppercase text-sm font-semibold"
          >
            Memories
          </span>
          <motion.h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-4xl md:text-5xl text-jungle-fresh mb-4 mt-2"
          >
            Adventure Awaits
          </motion.h2>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xl text-teal-dark/80"
          >
            Glimpses of unforgettable experiences
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {previewImages.map((image, idx) => (
            <Link
              key={idx}
              to={`/gallery/${image.slug}`}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="group relative overflow-hidden rounded-xl cursor-pointer aspect-square hover:-translate-y-3 hover:scale-105 transition-all duration-300"
            >
              {/* Main image */}
              <div className="relative w-full h-full">
                <OptimizedImage 
                  src={image.url}
                  size="card"
                  alt={image.alt}
                  className="w-full h-full transition-transform duration-700 group-hover:scale-110"
                  aspectRatio="1/1"
                />

                {/* Glossy overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-turquoise-primary/30 via-transparent to-teal-primary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Top glossy shine */}
                <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Glossy border */}
                <div className="absolute inset-0 border border-white/10 group-hover:border-turquoise-light/50 rounded-xl transition-colors duration-300"></div>

                {/* Content overlay */}
                <div className="absolute inset-0 p-4 flex flex-col justify-end">
                  {/* Info card */}
                  <div className="bg-gray-900/80 border border-turquoise-light/30 rounded-lg p-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white mb-1 text-sm sm:text-base">{image.title}</h3>
                  </div>
                </div>

                {/* Animated accent line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-turquoise-light via-orange-primary to-turquoise-light transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>

        {/* View Full Gallery CTA */}
        <div data-aos="fade-up" data-aos-delay="500" className="text-center">
          <Link to="/gallery">
            <AdventureButton className="!px-8 !py-3 group" showIcon={false}>
              <Image className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span>View Full Gallery</span>
            </AdventureButton>
          </Link>
        </div>
      </div>
    </section>
  );
}
