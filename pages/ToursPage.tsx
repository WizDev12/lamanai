import { Tours } from '../components/Tours';
import { motion } from 'motion/react';
import { TropicalDecor, VineDecor, JungleParticles } from '../components/TropicalDecor';
import { Backpack, Clock, Truck } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Helmet } from 'react-helmet-async';

export function ToursPage() {
  // ItemList Schema for all tours
   const toursListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Belize Adventure Tours",
    "description": "Complete list of adventure tours in Belize including cave tubing, Mayan ruins, zipline, and jungle adventures",
    "numberOfItems": 7,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Product",
          "name": "Cave Tubing Belize",
          "description": "Float through ancient Mayan caves on inner tubes along underground rivers. Experience stunning stalactites and stalagmites in pristine underground cave systems.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg",
          "url": "https://cavetubingbelize.bz/tours/cave-tubing-belize",
          "offers": {
            "@type": "Offer",
            "price": "50",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/cave-tubing-belize"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "247",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Product",
          "name": "Xunantunich Belize",
          "description": "Explore the magnificent El Castillo temple rising 130 feet above the jungle. Discover ancient Mayan hieroglyphics and panoramic views of Guatemala.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772219/xunan01_ocragj.png",
          "url": "https://cavetubingbelize.bz/tours/xunantunich-belize",
          "offers": {
            "@type": "Offer",
            "price": "80",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/xunantunich-belize"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "198",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "Product",
          "name": "ATM Cave",
          "description": "Belize's most famous cave expedition. Wade, swim, and climb through pristine chambers to see ancient Mayan artifacts and the Crystal Maiden skeleton.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772201/atm-cave-edited_jprno4.png",
          "url": "https://cavetubingbelize.bz/tours/atm-cave",
          "offers": {
            "@type": "Offer",
            "price": "145",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/atm-cave"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "312",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "Product",
          "name": "Tikal from Belize",
          "description": "Cross into Guatemala for a full-day adventure to the legendary Tikal National Park. Explore towering temples emerging from the jungle canopy at this UNESCO World Heritage site.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772194/pawel-wieladek-zY-86AGUDGc-unsplash_ijzoac.jpg",
          "url": "https://cavetubingbelize.bz/tours/tikal-from-belize",
          "offers": {
            "@type": "Offer",
            "price": "255",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/tikal-from-belize"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "156",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 5,
        "item": {
          "@type": "Product",
          "name": "Jungle Zip Line",
          "description": "Soar through the jungle canopy on multiple zipline cables. Experience breathtaking views and adrenaline rush above the rainforest.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772179/robin-canfield-iq4NMisXz7o-unsplash_swofiq.jpg",
          "url": "https://cavetubingbelize.bz/tours/jungle-zip-line",
          "offers": {
            "@type": "Offer",
            "price": "45",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/jungle-zip-line"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "reviewCount": "223",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 6,
        "item": {
          "@type": "Product",
          "name": "5 Mile Cave Kayaking",
          "description": "Paddle 5 miles through Barton Creek Cave system. Experience the longest navigable cave river in Belize with ancient Mayan ceremonial sites.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765771956/WhatsApp_Image_2025-05-29_at_11.50.40_PM_2_f9axkk.jpg",
          "url": "https://cavetubingbelize.bz/tours/5-mile-cave-kayaking",
          "offers": {
            "@type": "Offer",
            "price": "95",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/5-mile-cave-kayaking"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "134",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      },
      {
        "@type": "ListItem",
        "position": 7,
        "item": {
          "@type": "Product",
          "name": "Jungle ATV",
          "description": "Navigate jungle trails and muddy paths on a powerful ATV. Experience the thrill of off-road adventure through Belize's pristine rainforest terrain.",
          "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765771940/Jungle-ATV-Mahogany-Bay-Honduras_x394uh.jpg",
          "url": "https://cavetubingbelize.bz/tours/jungle-atv",
          "offers": {
            "@type": "Offer",
            "price": "95",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "priceValidUntil": "2025-12-31",
            "url": "https://cavetubingbelize.bz/tours/jungle-atv"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "189",
            "bestRating": "5",
            "worstRating": "1"
          }
        }
      }
    ]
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
        "name": "Tours",
        "item": "https://www.cavetubingbelize.bz/tours"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(toursListSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SEO 
        title="Belize Adventure Tours | Cave Tubing, Zipline & Jungle Tours - Cave Tubing Belize"
        description="Discover all our Belize adventure tours including cave tubing, zipline adventures, waterfall tours, jungle kayaking, and Mayan ruins exploration. Expert guides, premium equipment, and unforgettable experiences. Book your Belize tour package today."
        keywords="cave tubing belize, belize cave tubing, cave tubing in belize, belize cave tubing location, cave tubing san ignacio, san ignacio cave tubing, san ignacio belize cave tubing, cave kayaking belize, belize tubing and waterfall tour, cavetubing, belize tours, belize adventure tours, cave tubing tours, cave exploration belize, cave exploring belize, spelunking belize, caving belize, underground cave exploration, cave expeditions belize, cave tours belize, underground river tours, underground rivers belize, cave river tours, kayaking belize, belize kayaking, cave kayaking, jungle kayaking belize, river kayaking belize, kayak tours belize, kayaking tours belize, cave kayak adventure, atm cave belize, actun tunichil muknal, atm cave tour, actun tunichil muknal tour, crystal maiden cave, atm archaeological site, maya ruins belize, mayan ruins belize, xunantunich, xunantunich ruins, caracol ruins, cahal pech, lamanai ruins, altun ha, mayan temples belize, archaeological tours belize, ancient ruins belize, zipline belize, belize zipline tours, jungle zipline, canopy zipline tours, waterfall tours belize, waterfall hiking belize, belize waterfall adventures, jungle tours belize, rainforest tours, belize eco tours, eco adventures, sustainable tourism belize, nature tours belize, wildlife tours belize, san ignacio tours, cayo district tours, belize city tours, inland belize tours, jungle adventures, belize excursions, belize tour packages, belize vacation packages, guided tours belize, expert guides belize, professional tour guides, belize tour operator, belize tour company, all inclusive tours, combo tours belize, multi activity tours, adventure packages, things to do in belize, belize activities, adventure activities belize, outdoor adventures belize, barton creek cave, rio frio cave, chechem ha cave, cave tubing and zipline, family tours belize, group tours belize, private tours belize, day trips belize, cruise excursions belize"
        ogImage="https://res.cloudinary.com/dbprf7diz/image/upload/w_1200,h_630,c_fill,g_center/v1765772492/GOPR0426_bqnwqk.jpg"
        canonical="https://www.cavetubingbelize.bz/tours"
      />
      <JungleParticles />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-turquoise-50 via-lime-50 to-orange-50 pt-32 pb-20 overflow-hidden">
        <TropicalDecor position="top-left" size="lg" />
        <TropicalDecor position="top-right" size="md" />
        
        {/* Animated background elements - Jungle themed */}
        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(26, 184, 168, 0.15) 0%, rgba(168, 196, 64, 0.12) 50%, transparent 70%)'
          }}
          animate={{
            y: [0, 80, 0],
            x: [0, -40, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(231, 118, 56, 0.12) 0%, rgba(45, 95, 93, 0.1) 50%, transparent 70%)'
          }}
          animate={{
            y: [0, -70, 0],
            x: [0, 50, 0],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 18,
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
              Explore Our Adventures
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl text-jungle-fresh mb-6 mt-2"
            >
              Belize <span className="text-turquoise-primary drop-shadow-[0_0_20px_rgba(26,184,168,0.3)]">Adventure</span> Tours
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-teal-dark max-w-3xl mx-auto"
            >
              From cave tubing through ancient Mayan underground rivers to zipline adventures through pristine jungle canopy - 
              discover the most thrilling activities and best things to do in Belize. All tours include expert guides, 
              premium equipment, and unforgettable memories.
            </motion.p>
          </div>
        </div>
      </section>

      <Tours />

      {/* Additional Tour Information Section - Light jungle themed */}
      <section className="py-16 bg-gradient-to-b from-orange-50 via-lime-50 to-turquoise-50 relative overflow-hidden">
        <VineDecor side="left" />
        <VineDecor side="right" />
        
        {/* Background effects */}
        <motion.div
          className="absolute top-0 right-1/3 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(168, 196, 64, 0.12) 0%, transparent 70%)'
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
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/40 backdrop-blur-md border border-turquoise-primary/30 rounded-full mb-4 shadow-[0_4px_20px_rgba(26,184,168,0.15)] group-hover:shadow-[0_8px_30px_rgba(26,184,168,0.25)] transition-all">
                <Backpack className="w-8 h-8 text-turquoise-primary" />
              </div>
              <h3 className="text-xl mb-2 text-jungle-fresh">What to Bring</h3>
              <p className="text-teal-dark">
                Water shoes, swimwear, towel, sunscreen, insect repellent, and your sense of adventure. 
                We provide all safety equipment.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/40 backdrop-blur-md border border-orange-primary/30 rounded-full mb-4 shadow-[0_4px_20px_rgba(231,118,56,0.15)] group-hover:shadow-[0_8px_30px_rgba(231,118,56,0.25)] transition-all">
                <Clock className="w-8 h-8 text-orange-primary" />
              </div>
              <h3 className="text-xl mb-2 text-jungle-fresh">Tour Schedule</h3>
              <p className="text-teal-dark">
                Multiple departures daily from 7:00 AM - 2:00 PM. Private tours available with flexible timing. 
                Book in advance during peak season.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/40 backdrop-blur-md border border-turquoise-primary/30 rounded-full mb-4 shadow-[0_4px_20px_rgba(26,184,168,0.15)] group-hover:shadow-[0_8px_30px_rgba(26,184,168,0.25)] transition-all">
                <Truck className="w-8 h-8 text-turquoise-primary" />
              </div>
              <h3 className="text-xl mb-2 text-jungle-fresh">Transportation</h3>
              <p className="text-teal-dark">
                Hotel pickup and drop-off included from San Ignacio, Belize City, and surrounding areas. 
                Air-conditioned vehicles.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
