import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Camera, Instagram, Facebook, Users, Heart, Image as ImageIcon, Lightbulb, Video } from 'lucide-react';
import { TropicalDecor, VineDecor, JungleParticles } from '../components/TropicalDecor';
import { SEO } from '../components/SEO';
import { tourGalleries } from '../data/galleryData';
import { OptimizedImage } from '../components/OptimizedImage';
import { Helmet } from 'react-helmet-async';

export function GalleryPage() {
  const socialStats = [
    { icon: Users, value: '10K+', label: 'Followers' },
    { icon: Heart, value: '50K+', label: 'Likes' },
    { icon: ImageIcon, value: '5K+', label: 'Photos Shared' },
  ];

  // ImageGallery Schema
  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": "Cave Tubing Belize Photo Gallery",
    "description": "Professional photos and guest experiences from our Belize adventure tours",
    "url": "https://www.cavetubingbelize.bz/gallery"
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
        "item": "https://www.cavetubingbelize.bz"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Gallery",
        "item": "https://www.cavetubingbelize.bz/gallery"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(imageGallerySchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SEO 
        title="Photo Gallery | Cave Tubing Belize Adventure Photos & Guest Pictures"
        description="Browse our stunning photo gallery featuring real cave tubing adventures, underground river explorations, zipline experiences, and Mayan ruins tours in Belize. See authentic guest photos and professional adventure photography from our tours."
        keywords="cave tubing photos, belize adventure photos, cave tubing pictures, cave exploration photos, underground river photos, belize cave photos, jungle tour photos, zipline photos belize, mayan ruins photos, atm cave photos, cave tubing gallery, belize tour photos, adventure photography, cave tubing images, guest photos, real adventure photos, belize travel photos, cave photography, jungle photography, underground caves pictures, belize photography, tour gallery, adventure gallery, guest experiences, customer photos, testimonial photos, authentic belize photos"
        ogImage="https://res.cloudinary.com/dbprf7diz/image/upload/w_1200,h_630,c_fill,g_center/v1765772494/GOPR0543_v86qvz.jpg"
        canonical="https://www.cavetubingbelize.bz/gallery"
      />
      <JungleParticles />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-turquoise-50 via-lime-50 to-orange-50 pt-32 pb-20 overflow-hidden">
        <TropicalDecor position="top-left" size="lg" />
        <TropicalDecor position="top-right" size="md" />
        
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(26, 184, 168, 0.15) 0%, rgba(168, 196, 64, 0.12) 50%, transparent 70%)'
          }}
          animate={{
            y: [0, 70, 0],
            x: [0, -40, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Jungle texture */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(26,184,168,.15) 35px, rgba(26,184,168,.15) 70px)'
        }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-teal-primary tracking-wider uppercase text-sm"
            >
              Photo Gallery
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl text-jungle-fresh mb-6 mt-2"
            >
              Adventure <span className="text-turquoise-primary drop-shadow-[0_0_20px_rgba(26,184,168,0.3)]">Gallery</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-teal-dark max-w-3xl mx-auto"
            >
              Explore stunning photos from our cave tubing adventures, jungle expeditions, and Mayan ruins tours
            </motion.p>
          </div>
        </div>
      </section>

      {/* Tour Galleries Grid */}
      <section className="py-20 bg-white relative overflow-hidden">
        <VineDecor side="left" />
        <VineDecor side="right" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-turquoise-primary tracking-wider uppercase text-sm">Browse by Tour</span>
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4 mt-2">
              Tour Galleries
            </h2>
            <p className="text-xl text-teal-dark/70 max-w-2xl mx-auto">
              View photos from each of our exciting adventures in Belize
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {tourGalleries.map((gallery, idx) => (
              <motion.div
                key={gallery.tourId}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <Link to={`/gallery/${gallery.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
                    <div className="relative h-64 sm:h-72 overflow-hidden">
                      <OptimizedImage
                        src={gallery.coverImage}
                        size="card"
                        alt={`${gallery.title} photo gallery cover`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        aspectRatio="3/4"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>
                      
                      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-2 text-white text-sm border border-white/30">
                        <Camera className="w-4 h-4" />
                        <span>{gallery.images.length} Photos</span>
                      </div>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                      <h3 className="text-white text-lg sm:text-xl mb-1 sm:mb-2 transition-transform duration-300 group-hover:translate-x-1" style={{ fontWeight: '700' }}>
                        {gallery.title}
                      </h3>
                      <p className="text-white/90 text-xs sm:text-sm mb-2 sm:mb-3" style={{ lineHeight: '1.5' }}>
                        {gallery.description}
                      </p>
                      <div className="flex items-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-sm" style={{ fontWeight: '600' }}>View Gallery</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section - Jungle themed */}
      <section className="py-16 bg-gradient-to-br from-turquoise-primary via-teal-primary to-turquoise-primary relative overflow-hidden">
        <VineDecor side="left" />
        <VineDecor side="right" />
        
        {/* Add dramatic effects */}
        <div className="absolute inset-0 bg-gradient-to-tr from-lime-primary/20 via-transparent to-orange-primary/20"></div>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,.1) 30px, rgba(255,255,255,.1) 60px)'
        }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl text-white mb-4 drop-shadow-lg">
              Share Your Adventure
            </h2>
            <p className="text-xl text-white/90 drop-shadow-md">
              Tag us in your photos and become part of our adventure community!
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 mb-12">
            {socialStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="text-center text-white"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-md rounded-full mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl mb-2">{stat.value}</div>
                  <div className="text-cyan-100">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-white text-lg mb-4">
              Use hashtag <span className="text-cyan-200">#CaveTubingBelize</span> to be featured
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://instagram.com/cavetubingbelize"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white/30 transition-colors"
              >
                <Instagram className="w-5 h-5" />
                Follow on Instagram
              </a>
              <a
                href="https://facebook.com/cavetubingbelize"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white hover:bg-white/30 transition-colors"
              >
                <Facebook className="w-5 h-5" />
                Like on Facebook
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Tips Section - Flowing jungle design without cards */}
      <section className="py-20 bg-gradient-to-b from-orange-50 via-lime-50 to-turquoise-50 relative overflow-hidden">
        <TropicalDecor position="bottom-left" size="lg" />
        
        {/* Animated background elements */}
        <motion.div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(168, 196, 64, 0.15) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="text-teal-primary tracking-wider uppercase text-sm">
              Capture The Moment
            </span>
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4 mt-2">
              Photography Tips for Your Adventure
            </h2>
            <p className="text-xl text-teal-dark/80 max-w-2xl mx-auto">
              Make the most of your cave tubing experience and create lasting memories
            </p>
          </motion.div>

          <div className="space-y-16">
            {/* Waterproof Camera */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-20 h-20 bg-white/80 backdrop-blur-sm border border-turquoise-primary/20 rounded-full flex items-center justify-center shadow-lg">
                    <Camera className="w-9 h-9 text-turquoise-primary" />
                  </div>
                  <div className="absolute -inset-3 bg-turquoise-primary/5 rounded-full blur-lg -z-10"></div>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl text-jungle-fresh mb-2">
                  Waterproof Camera
                </h3>
                <p className="text-base text-teal-dark/80 leading-relaxed">
                  Bring a waterproof camera or GoPro to capture underwater shots and stunning cave formations. 
                  We also offer professional photography services for the ultimate adventure documentation.
                </p>
              </div>
            </motion.div>

            {/* Lighting in Caves */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-20 h-20 bg-white/80 backdrop-blur-sm border border-lime-primary/20 rounded-full flex items-center justify-center shadow-lg">
                    <Lightbulb className="w-9 h-9 text-lime-primary" />
                  </div>
                  <div className="absolute -inset-3 bg-lime-primary/5 rounded-full blur-lg -z-10"></div>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl text-jungle-fresh mb-2">
                  Lighting in Caves
                </h3>
                <p className="text-base text-teal-dark/80 leading-relaxed">
                  Cave photography requires proper lighting. We provide headlamps, and our expert guides know 
                  the best spots and angles for capturing stunning photos of the underground rivers.
                </p>
              </div>
            </motion.div>

            {/* Video Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className="w-20 h-20 bg-white/80 backdrop-blur-sm border border-orange-primary/20 rounded-full flex items-center justify-center shadow-lg">
                    <Video className="w-9 h-9 text-orange-primary" />
                  </div>
                  <div className="absolute -inset-3 bg-orange-primary/5 rounded-full blur-lg -z-10"></div>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl text-jungle-fresh mb-2">
                  Video Content
                </h3>
                <p className="text-base text-teal-dark/80 leading-relaxed">
                  Create amazing video content of your jungle adventure. Our experienced guides can help you 
                  capture the perfect shots and angles to share your incredible journey.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
