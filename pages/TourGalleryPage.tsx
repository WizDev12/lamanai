import { useParams, Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, X, Plus } from 'lucide-react';
import { SEO } from '../components/SEO';
import { getGalleryBySlug } from '../data/galleryData';
import { useState } from 'react';
import { OptimizedImage } from '../components/OptimizedImage';
import { getCloudinaryUrl } from '../utils/cloudinary';
import { Helmet } from 'react-helmet-async';

export function TourGalleryPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const gallery = getGalleryBySlug(slug || '');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(20); // Show 20 images initially

  if (!gallery) {
    return <Navigate to="/gallery" replace />;
  }

  const totalImages = gallery.images.length;
  const hasMoreImages = visibleCount < totalImages;
  const displayedImages = gallery.images.slice(0, visibleCount);

  // ImageGallery Schema
  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": `${gallery.title} Photo Gallery - Cave Tubing Belize`,
    "description": gallery.description,
    "url": `https://cavetubingbelize.bz/gallery/${gallery.slug}`,
    "image": gallery.images.map(img => ({
      "@type": "ImageObject",
      "contentUrl": img.src,
      "name": img.title || img.alt,
      "description": img.alt,
      "thumbnailUrl": img.src.includes('cloudinary.com') 
        ? img.src.replace('/upload/', '/upload/w_400,h_300,c_fill,g_center/') 
        : img.src
    }))
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://cavetubingbelize.bz"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Gallery",
        "item": "https://cavetubingbelize.bz/gallery"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": gallery.title,
        "item": `https://cavetubingbelize.bz/gallery/${gallery.slug}`
      }
    ]
  };

  // CollectionPage Schema
  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${gallery.title} Photo Gallery`,
    "description": gallery.description,
    "url": `https://cavetubingbelize.bz/gallery/${gallery.slug}`,
    "mainEntity": {
      "@type": "ImageGallery",
      "name": `${gallery.title} Photos`,
      "numberOfItems": totalImages
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "contentUrl": gallery.coverImage
    }
  };

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 12, totalImages)); // Load 12 more
  };

  const handleBackClick = () => {
    navigate(-1); // Go back to previous page in history
  };

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % gallery.images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + gallery.images.length) % gallery.images.length);
  };

  return (
    <div className="min-h-screen relative" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #e0f2f1 50%, #fff3e0 100%)' }}>
      <SEO
        title={`${gallery.title} Photo Gallery | Cave Tubing Belize`}
        description={`Browse stunning photos from our ${gallery.title} tour in Belize. See real images from this incredible adventure and get inspired for your journey.`}
        keywords={`cave tubing belize, belize cave tubing, ${gallery.title.toLowerCase()}, ${gallery.title.toLowerCase()} photos, ${gallery.title.toLowerCase()} gallery, ${gallery.title.toLowerCase()} images, ${gallery.title.toLowerCase()} pictures, belize tour photos, belize adventure photos, cave tubing pictures, cave exploration photos, underground river photos, jungle tour photos, belize travel photography, adventure photography belize, tour documentation, guest photos, real adventure photos, belize experiences`}
        canonical={`https://www.cavetubingbelize.bz/gallery/${gallery.slug}`}
        ogImage={gallery.coverImage.includes('cloudinary.com') ? gallery.coverImage.replace('/upload/', '/upload/w_1200,h_630,c_fill,g_center/') : gallery.coverImage}
      />

      {/* Decorative gradient orbs */}
      <div 
        className="fixed top-0 right-0 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(69, 147, 61, 0.3) 0%, transparent 70%)' }}
      />
      <div 
        className="fixed bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[100px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(26, 184, 168, 0.3) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Back Navigation */}
          <button
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg transition-all duration-300 cursor-pointer"
            style={{ color: '#45933d', border: 'none', background: 'transparent' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(69, 147, 61, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl mb-4" style={{ color: '#0d3d3d', fontWeight: '700', letterSpacing: '-0.02em' }}>
              {gallery.title} <span style={{ color: '#45933d' }}>Gallery</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(13, 61, 61, 0.7)', lineHeight: '1.6' }}>
              {gallery.description}
            </p>
          </motion.div>

          {/* Masonry Gallery Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {displayedImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl cursor-pointer"
                style={{
                  background: 'rgba(255, 255, 255, 0.8)',
                  border: '1px solid rgba(69, 147, 61, 0.1)',
                  boxShadow: '0 4px 20px rgba(13, 61, 61, 0.08)'
                }}
                onClick={() => openLightbox(index)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 32px rgba(13, 61, 61, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(13, 61, 61, 0.08)';
                }}
              >
                <div className="aspect-[4/3] h-64 sm:h-72 overflow-hidden">
                  <OptimizedImage
                    src={image.src}
                    size="thumbnail"
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    aspectRatio="auto"
                  />
                </div>
                {image.title && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white" style={{ fontWeight: '600' }}>{image.title}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Load More Button */}
          {hasMoreImages && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-16 text-center p-8 rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(250, 255, 248, 0.85) 100%)',
                border: '1px solid rgba(69, 147, 61, 0.15)',
                boxShadow: '0 8px 32px rgba(13, 61, 61, 0.1)'
              }}
            >
              <button
                onClick={loadMore}
                className="inline-block px-8 py-4 rounded-xl text-white transition-all duration-300"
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
                Load More <Plus className="w-5 h-5 inline-block ml-2" />
              </button>
            </motion.div>
          )}

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center p-8 rounded-3xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(250, 255, 248, 0.85) 100%)',
              border: '1px solid rgba(69, 147, 61, 0.15)',
              boxShadow: '0 8px 32px rgba(13, 61, 61, 0.1)'
            }}
          >
            <h2 className="text-3xl mb-4" style={{ color: '#0d3d3d', fontWeight: '700' }}>
              Ready to Experience This Adventure?
            </h2>
            <p className="text-lg mb-6" style={{ color: 'rgba(13, 61, 61, 0.7)', maxWidth: '600px', margin: '0 auto 24px' }}>
              Join us for an unforgettable journey through Belize's natural wonders
            </p>
            <Link
              to={`/tours/${gallery.slug}`}
              className="inline-block px-8 py-4 rounded-xl text-white transition-all duration-300"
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
              View Tour Details & Book Now
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/95"
          onClick={closeLightbox}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300"
            style={{ 
              position: 'fixed',
              top: '1rem',
              right: '1rem',
              zIndex: 70,
              backdropFilter: 'blur(10px)'
            }}
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300"
            style={{ 
              position: 'fixed',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 70,
              backdropFilter: 'blur(10px)'
            }}
          >
            <ArrowLeft className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{ 
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              maxWidth: '90vw',
              maxHeight: '90vh',
              position: 'relative'
            }}
          >
            <img
              src={getCloudinaryUrl(gallery.images[selectedImageIndex].src, 'full')}
              alt={gallery.images[selectedImageIndex].alt}
              className="rounded-xl"
              style={{ 
                maxWidth: '100%',
                maxHeight: 'calc(90vh - 100px)',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                boxShadow: '0 20px 80px rgba(0, 0, 0, 0.5)'
              }}
            />
            {gallery.images[selectedImageIndex].title && (
              <p className="text-white text-lg sm:text-xl text-center px-4" style={{ fontWeight: '600' }}>
                {gallery.images[selectedImageIndex].title}
              </p>
            )}
            <p className="text-white/60 text-sm">
              {selectedImageIndex + 1} / {gallery.images.length}
            </p>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="text-white bg-white/10 hover:bg-white/20 rounded-full p-3 transition-all duration-300"
            style={{ 
              position: 'fixed',
              right: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 70,
              backdropFilter: 'blur(10px)'
            }}
          >
            <ArrowLeft className="w-6 h-6 rotate-180" />
          </button>
        </div>
      )}

      {/* JSON-LD Schema */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(imageGallerySchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(collectionPageSchema)}
        </script>
      </Helmet>
    </div>
  );
}
