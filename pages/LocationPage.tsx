import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Award, Users, Shield, Star, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { TropicalDecor, JungleParticles } from '../components/TropicalDecor';
import { SEO } from '../components/SEO';
import { OptimizedImage } from '../components/OptimizedImage';

export function LocationPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Structured Data - LocalBusiness Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TouristAttractionBusiness",
    "name": "Cave Tubing Belize",
    "image": "https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg",
    "@id": "https://www.cavetubingbelize.bz",
    "url": "https://www.cavetubingbelize.bz",
    "telephone": "+501-614-7601",
    "email": "info@cavetubingbelize.bz",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "37 Miles George Price Highway, Frank's Eddy Village",
      "addressLocality": "Cayo District",
      "addressRegion": "Cayo District",
      "postalCode": "",
      "addressCountry": "BZ"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 17.208210583648775,
      "longitude": -88.65302392393032
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "07:00",
        "closes": "17:00"
      }
    ],
    "sameAs": [
      "https://www.facebook.com/cavetubingbelize",
      "https://www.instagram.com/cavetubingbelize"
    ],
    "areaServed": [
      {
        "@type": "City",
        "name": "San Ignacio"
      },
      {
        "@type": "City",
        "name": "Belmopan"
      },
      {
        "@type": "City",
        "name": "Belize City"
      },
      {
        "@type": "State",
        "name": "Cayo District"
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Belize Adventure Tours",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Cave Tubing Tours",
            "description": "Float through ancient Mayan caves on inner tubes"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "ATM Cave Expedition",
            "description": "Explore Actun Tunichil Muknal sacred cave"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Mayan Ruins Tours",
            "description": "Visit Xunantunich, Tikal, Caracol, and Altun Ha"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Jungle Zipline Adventures",
            "description": "Soar through the rainforest canopy"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Cave Kayaking",
            "description": "Paddle through Barton Creek Cave system"
          }
        }
      ]
    }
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
        "name": "Location",
        "item": "https://www.cavetubingbelize.bz/location"
      }
    ]
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      content: ['37 Miles George Price Highway', "Frank's Eddy Village", 'Cayo District, Belize'],
      color: 'turquoise'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: ['+501-614-7601'],
      link: 'tel:+5016147601',
      subtitle: 'WhatsApp Available',
      color: 'lime'
    },
    {
      icon: Mail,
      title: 'Email',
      content: ['info@cavetubingbelize.bz'],
      link: 'mailto:info@cavetubingbelize.bz',
      subtitle: 'Quick Response',
      color: 'orange'
    },
    {
      icon: Clock,
      title: 'Hours',
      content: ['Open Daily', '7:00 AM - 5:00 PM'],
      subtitle: 'Year Round',
      color: 'teal'
    }
  ];

  const whyChoose = [
    {
      icon: Award,
      title: 'Licensed & Certified',
      description: 'Official Belize Tourism Board licensed operator with fully certified guides'
    },
    {
      icon: Users,
      title: 'Expert Local Guides',
      description: 'Born and raised in Belize, our guides share authentic knowledge and passion'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Top-quality equipment, comprehensive insurance, and strict safety protocols'
    },
    {
      icon: Star,
      title: '5-Star Rated',
      description: '487+ excellent reviews from satisfied adventurers worldwide'
    }
  ];

  const serviceAreas = [
    {
      title: 'San Ignacio & Santa Elena',
      description: 'Free pickup from all hotels and resorts in the San Ignacio area'
    },
    {
      title: 'Belmopan',
      description: "Complimentary transportation from Belize's capital city"
    },
    {
      title: 'Belize City & Cruise Port',
      description: 'Special tours available for cruise ship passengers and city visitors'
    },
    {
      title: 'Cayo District',
      description: 'Serving all communities throughout the Cayo region'
    }
  ];

  const directions = [
    {
      title: 'From San Ignacio',
      steps: [
        'Take the George Price Highway east',
        'Drive approximately 30 minutes',
        "Look for Frank's Eddy Village at Mile 37",
        'Free parking available'
      ]
    },
    {
      title: 'From Belmopan',
      steps: [
        'Head west on George Price Highway',
        'Approximately 20 minutes drive',
        'Scenic jungle route with great views',
        'Well-marked signs along the way'
      ]
    },
    {
      title: 'From Belize City',
      steps: [
        'Take George Price Highway west toward Belmopan',
        'Continue on George Price Highway to Mile 37',
        'Total drive time: about 1 hour',
        'We offer pickup service for groups'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SEO
        title="Our Location & Contact Info | Cave Tubing Belize - Frank's Eddy Village, Cayo District"
        description="Visit Cave Tubing Belize at 37 Miles George Price Highway, Frank's Eddy Village, Cayo District. Serving San Ignacio, Belmopan, and Belize City. Licensed Belize tour operator offering 11 adventure tours. Open daily 7am-5pm. Contact: +501-614-7601 | info@cavetubingbelize.bz"
        keywords="cave tubing belize location, belize tour operator san ignacio, franks eddy village belize, cave tubing meeting point, belize adventure tours cayo district, licensed belize tour company, cave tubing belize address, san ignacio tour operator, belmopan tours, belize city tours, cave tubing directions, how to get to cave tubing belize, belize tour company contact, george price highway tours, hummingbird highway tours"
        canonical="https://www.cavetubingbelize.bz/location"
      />
      <JungleParticles />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="https://res.cloudinary.com/dbprf7diz/image/upload/v1765772482/GOPR0173_quxjqx.jpg"
            size="hero"
            alt="Cave Tubing Belize Location - Jungle Adventure in Cayo District"
            className="w-full h-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-gray-900/80"></div>
        </div>

        <motion.div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(26, 184, 168, 0.2) 0%, rgba(168, 196, 64, 0.15) 50%, transparent 70%)"
          }}
          animate={{
            y: [0, 80, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-orange-primary/10 backdrop-blur-md border border-orange-primary/30 px-4 py-2 rounded-full mb-6">
              <MapPin className="w-5 h-5 text-orange-primary" />
              <span className="text-orange-primary tracking-wider uppercase text-sm">Find Us</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-white mb-6">
              Visit Us in <span className="text-turquoise-light">Belize</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Located in Frank's Eddy Village on the scenic George Price Highway in the heart of Cayo District
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TropicalDecor position="top-right" size="md" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">
              Get In Touch
            </h2>
            <p className="text-xl text-teal-dark/70">
              We're here to help plan your perfect Belize adventure
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white/60 backdrop-blur-md border border-turquoise-primary/20 rounded-2xl p-6 text-center shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_50px_rgba(26,184,168,0.25)] transition-all hover:-translate-y-1"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-turquoise-primary/10 to-lime-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-jungle-fresh" />
                  </div>
                  <h3 className="text-lg text-jungle-fresh mb-3">
                    {item.title}
                  </h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      className="text-turquoise-primary hover:text-jungle-fresh transition-colors block mb-2"
                    >
                      {item.content[0]}
                    </a>
                  ) : (
                    item.content.map((line, i) => (
                      <p key={i} className="text-teal-dark/80">{line}</p>
                    ))
                  )}
                  {item.subtitle && (
                    <p className="text-sm text-teal-dark/60 mt-2">{item.subtitle}</p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative overflow-hidden">
        <motion.div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(168, 196, 64, 0.15) 0%, transparent 70%)"
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-turquoise-primary/10 px-4 py-2 rounded-full mb-4">
              <Navigation className="w-5 h-5 text-turquoise-primary" />
              <span className="text-turquoise-primary tracking-wider uppercase text-sm">Navigate</span>
            </div>
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">
              Find Us on the Map
            </h2>
            <p className="text-xl text-teal-dark/70">
              Mile 37, George Price Highway, Frank's Eddy Village
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/60 backdrop-blur-md rounded-3xl p-4 shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-turquoise-primary/20"
          >
            <div className="w-full rounded-2xl overflow-hidden" style={{ height: '450px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4813.647735204088!2d-88.65302392393032!3d17.208210583648775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f5dd5629fdddc3b%3A0x7d44db9399cddc11!2sCave%20Tubing%20Belize!5e1!3m2!1sen!2sbz!4v1766125260988!5m2!1sen!2sbz"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cave Tubing Belize Location - Frank's Eddy Village, Cayo District"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Location & Service Area */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TropicalDecor position="top-left" size="lg" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-6">
                About Our Location
              </h2>
              <div className="space-y-4 text-teal-dark/80 leading-relaxed">
                <p>
                  Cave Tubing Belize is strategically located in <strong className="text-jungle-fresh">Frank's Eddy Village</strong> at <strong className="text-jungle-fresh">Mile 37 on the George Price Highway</strong> in the <strong className="text-jungle-fresh">Cayo District</strong> of Belize.
                </p>
                <p>
                  Our prime location provides immediate access to pristine <strong className="text-jungle-fresh">underground river cave systems</strong> and serves as the perfect base camp for exploring Belize's most spectacular inland adventures.
                </p>
                <p>
                  We're conveniently situated between <strong className="text-jungle-fresh">San Ignacio</strong> (30 minutes), <strong className="text-jungle-fresh">Belmopan</strong> (20 minutes), and <strong className="text-jungle-fresh">Belize City</strong> (1 hour), making us easily accessible from all major tourist destinations in Belize.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-6">
                Service Area
              </h2>
              <div className="space-y-4">
                {serviceAreas.map((area, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-turquoise-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <MapPin className="w-5 h-5 text-turquoise-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg text-jungle-fresh mb-1">{area.title}</h4>
                      <p className="text-teal-dark/80">{area.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-b from-orange-50 via-lime-50 to-turquoise-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">
              Why Choose Cave Tubing Belize
            </h2>
            <p className="text-xl text-teal-dark/70">
              Licensed, experienced, and trusted by thousands
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="bg-white/60 backdrop-blur-md border border-turquoise-primary/20 rounded-2xl p-6 text-center shadow-[0_8px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_50px_rgba(26,184,168,0.25)] transition-all"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-turquoise-primary/10 to-lime-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-jungle-fresh" />
                  </div>
                  <h3 className="text-lg text-jungle-fresh mb-3">
                    {item.title}
                  </h3>
                  <p className="text-teal-dark/80 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Get Here */}
      <section className="py-20 bg-white relative overflow-hidden">
        <TropicalDecor position="bottom-right" size="lg" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-4">
              How to Get Here
            </h2>
            <p className="text-xl text-teal-dark/70">
              Easy access from all major cities in Belize
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {directions.map((dir, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-gradient-to-br from-turquoise-50 to-lime-50 border border-turquoise-primary/20 rounded-2xl p-6"
              >
                <h3 className="text-xl text-jungle-fresh mb-4">{dir.title}</h3>
                <ul className="space-y-2">
                  {dir.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-teal-dark/80">
                      <span className="text-turquoise-primary mt-1">•</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
