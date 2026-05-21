import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import { tours } from "../data/toursData";
import { SEO } from "../components/SEO";
import { motion } from "motion/react";
import {
  TropicalDecor,
  JungleParticles,
} from "../components/TropicalDecor";
import {
  Clock,
  Users,
  Star,
  Check,
  Backpack,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { AdventureButton } from "../components/AdventureButton";
import { useState } from "react";
import { BookingModal } from "../components/BookingModal";
import { TourGalleryPreview } from "../components/TourGalleryPreview";
import { OptimizedImage } from "../components/OptimizedImage";
import { Helmet } from "react-helmet-async";

export function TourDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const tour = tours.find((t) => t.slug === slug);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!tour) {
    return <Navigate to="/tours" replace />;
  }

  const handleBookNow = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": tour.title,
    "description": tour.seoDescription,
    "image": tour.image,
    "brand": {
      "@type": "Brand",
      "name": "High Temple Lamanai"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://www.hightemplelamanai.com/tours/${tour.slug}`,
      "priceCurrency": "USD",
      "price": tour.price.replace(/[^0-9.]/g, ''),
      "availability": "https://schema.org/InStock",
      "validFrom": "2024-01-01"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": tour.rating.toString(),
      "reviewCount": "127"
    }
  };

  const touristAttractionSchema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": tour.title,
    "description": tour.seoDescription,
    "image": tour.image,
    "touristType": "Adventure Seekers"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.hightemplelamanai.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tours",
        "item": "https://www.hightemplelamanai.com/tours"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tour.title,
        "item": `https://www.hightemplelamanai.com/tours/${tour.slug}`
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(touristAttractionSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SEO
        title={`${tour.title} | Belize Tour — High Temple Lamanai`}
        description={tour.seoDescription.slice(0, 160)}
        keywords={`${tour.title.toLowerCase()}, ${tour.title.toLowerCase()} Belize, Lamanai tours Belize, Orange Walk tours, New River Lagoon Belize, Maya ruins Belize, Belize adventure tours, High Temple Lamanai`}
        ogImage={tour.image.includes('cloudinary.com') ? tour.image.replace('/upload/', '/upload/w_1200,h_630,c_fill,g_center/') : tour.image}
        canonical={`https://www.hightemplelamanai.com/tours/${tour.slug}`}
      />
      <JungleParticles />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src={tour.image}
            size="hero"
            alt={tour.alt}
            className="w-full h-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/80"></div>
        </div>

        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(201, 168, 76, 0.15) 0%, rgba(26, 184, 168, 0.1) 50%, transparent 70%)",
          }}
          animate={{ y: [0, 80, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button
            onClick={handleBackClick}
            className="inline-flex items-center gap-2 text-turquoise-light hover:bg-[#1ab8a8] hover:text-white transition-all mb-8 px-4 py-2 rounded-lg -ml-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-turquoise-light text-sm tracking-wider uppercase">
                {tour.duration}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl text-white mb-6">
              {tour.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2 text-white">
                <Clock className="w-5 h-5 text-turquoise-light" />
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Users className="w-5 h-5 text-turquoise-light" />
                <span>{tour.groupSize}</span>
              </div>
              <div className="text-3xl font-bold text-white">
                {tour.price}
                <span className="text-lg text-gray-300"> /person</span>
              </div>
            </div>

            <AdventureButton
              className="!px-10 !py-4 !text-lg"
              onClick={handleBookNow}
            >
              Book This Tour Now
            </AdventureButton>
          </motion.div>
        </div>
      </section>

      {/* Full Description Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TropicalDecor position="top-right" size="md" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-6">
              About This Adventure
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-teal-dark/80 leading-relaxed text-lg">
                {tour.seoDescription}
              </p>
              <p className="text-teal-dark/80 leading-relaxed text-lg mt-4">
                {tour.fullDescription}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tour Highlights Grid */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">
              Tour Highlights
            </h2>
            <p className="text-xl text-teal-dark/70">
              Why this adventure is unforgettable
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tour.highlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-turquoise-50 to-lime-50 border border-turquoise-primary/10 rounded-2xl p-6 text-center hover:shadow-[0_8px_30px_rgba(26,184,168,0.2)] transition-all group"
              >
                <div className="w-14 h-14 bg-turquoise-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Star className="w-7 h-7 text-turquoise-primary" />
                </div>
                <p className="text-jungle-fresh">{highlight}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <TourGalleryPreview tourId={tour.id} tourSlug={tour.slug} />

      {/* What's Included & What to Bring */}
      <section className="py-20 bg-gradient-to-b from-orange-50 via-lime-50 to-turquoise-50 relative overflow-hidden">
        <TropicalDecor position="top-left" size="lg" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            {/* What's Included */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/60 backdrop-blur-md border border-turquoise-primary/20 rounded-3xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_50px_rgba(0,0,0,0.15)] transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-turquoise-primary/10 rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-turquoise-primary" />
                </div>
                <h3 className="text-2xl text-jungle-fresh">What's Included</h3>
              </div>
              <ul className="space-y-3">
                {tour.included.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span className="text-teal-dark">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* What to Bring */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/60 backdrop-blur-md border border-orange-primary/20 rounded-3xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_50px_rgba(0,0,0,0.15)] transition-all"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-primary/10 rounded-full flex items-center justify-center">
                  <Backpack className="w-6 h-6 text-orange-primary" />
                </div>
                <h3 className="text-2xl text-jungle-fresh">What to Bring</h3>
              </div>
              <ul className="space-y-3">
                {tour.whatToBring.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Backpack className="w-5 h-5 text-orange-primary flex-shrink-0 mt-0.5" />
                    <span className="text-teal-dark">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-6">
              Ready for This Adventure?
            </h2>
            <p className="text-xl text-teal-dark/80 mb-8 max-w-2xl mx-auto">
              Book your {tour.title} experience today. Our guides are ready.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <AdventureButton className="!px-10 !py-4 !text-lg" onClick={handleBookNow}>
                Book Now — {tour.price} /person
              </AdventureButton>
              <Link to="/contact">
                <button className="px-10 py-4 text-lg bg-white border-2 border-turquoise-primary text-turquoise-primary rounded-full hover:bg-turquoise-primary hover:text-white transition-all">
                  Have Questions?
                </button>
              </Link>
            </div>

            <p className="text-sm text-teal-dark/60 mt-6">
              Small groups · Expert guides · Free cancellation 24h before
            </p>
          </motion.div>
        </div>
      </section>

      {isModalOpen && (
        <BookingModal
          isOpen={isModalOpen}
          tour={tour}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
