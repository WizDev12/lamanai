import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Camera } from 'lucide-react';
import { getGalleryById } from '../data/galleryData';
import { OptimizedImage } from './OptimizedImage';

interface TourGalleryPreviewProps {
  tourId: number;
  tourSlug: string;
}

export function TourGalleryPreview({ tourId, tourSlug }: TourGalleryPreviewProps) {
  const gallery = getGalleryById(tourId);

  if (!gallery || !gallery.images.length) {
    return null;
  }

  // Show first 4 images as preview
  const previewImages = gallery.images.slice(0, 4);
  const remainingCount = gallery.images.length - 4;

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full" style={{
            background: 'rgba(69, 147, 61, 0.1)',
            border: '1px solid rgba(69, 147, 61, 0.2)'
          }}>
            <Camera className="w-5 h-5" style={{ color: '#45933d' }} />
            <span className="text-sm" style={{ color: '#45933d', fontWeight: '600' }}>
              Photo Gallery
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#0d3d3d', fontWeight: '700', letterSpacing: '-0.02em' }}>
            See This Adventure in <span style={{ color: '#45933d' }}>Action</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(13, 61, 61, 0.7)' }}>
            Browse photos from real adventures and get inspired for your journey
          </p>
        </motion.div>

        {/* Gallery Preview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {previewImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
              style={{
                background: 'rgba(255, 255, 255, 0.8)',
                border: '1px solid rgba(69, 147, 61, 0.1)',
                boxShadow: '0 4px 20px rgba(13, 61, 61, 0.08)'
              }}
            >
              <Link to={`/gallery/${tourSlug}`}>
                <OptimizedImage
                  src={image.src}
                  size="thumbnail"
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Last image overlay showing remaining count */}
                {index === 3 && remainingCount > 0 && (
                  <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white">
                    <span className="text-4xl mb-2" style={{ fontWeight: '700' }}>+{remainingCount}</span>
                    <span className="text-sm">More Photos</span>
                  </div>
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View Full Gallery Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            to={`/gallery/${tourSlug}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #26a69a 0%, #0d6e6e 100%)',
              boxShadow: '0 4px 20px rgba(38, 166, 154, 0.3)',
              fontWeight: '600',
              letterSpacing: '0.02em'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 28px rgba(38, 166, 154, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(38, 166, 154, 0.3)';
            }}
          >
            <Camera className="w-5 h-5" />
            <span>View Full Gallery ({gallery.images.length} Photos)</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
