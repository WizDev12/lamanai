import { Contact } from '../components/Contact';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { TropicalDecor, VineDecor, JungleParticles } from '../components/TropicalDecor';
import { SEO } from '../components/SEO';
import { Helmet } from 'react-helmet-async';

export function ContactPage() {
  // ContactPage Schema
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Cave Tubing Belize",
    "description": "Contact Cave Tubing Belize for bookings, questions, and tour information",
    "url": "https://www.cavetubingbelize.bz/contact"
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
        "name": "Contact",
        "item": "https://www.cavetubingbelize.bz/contact"
      }
    ]
  };

  const faqs = [
    {
      question: 'How do I book a tour?',
      answer: 'You can book directly through our contact form, call us, or email. We recommend booking at least 48 hours in advance, especially during peak season (December-April).'
    },
    {
      question: 'What is your cancellation policy?',
      answer: 'Free cancellation up to 24 hours before the tour. Cancellations within 24 hours are subject to a 50% fee. No-shows are non-refundable.'
    },
    {
      question: 'Do you offer group discounts?',
      answer: 'Yes! Groups of 6 or more receive a 10% discount. Contact us for corporate and school group rates.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept cash (USD and BZD), credit cards (Visa, Mastercard, Amex), and PayPal. A deposit may be required for large groups.'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative">
      <SEO 
        title="Contact Cave Tubing Belize | Book Tours, Get Info & Ask Questions"
        description="Contact Cave Tubing Belize for tour bookings, questions, and information. Located at Mile 41, Hummingbird Highway. Email: info@cavetubingbelize.bz. Phone: +501 614-7601. Available 24/7. Quick response, personalized service, and flexible tour options."
        keywords="contact cave tubing belize, cave tubing belize, belize cave tubing, cave tubing san ignacio, san ignacio cave tubing, book belize tours, belize cave tubing contact, tour booking belize, cave tubing phone number, cave tubing email, san ignacio contact, belize tour information, book cave tour, cave tubing reservations, belize tour inquiry, contact tour guide belize, cave tubing questions, reserve cave tubing, schedule cave tour, tour availability belize, booking information, contact tour operator, reach cave tubing belize, get in touch, inquiries, tour help, customer service belize, cave tour contact, adventure tour booking, book adventure tours, reserve tours belize, belize excursion booking, tour coordinator contact, cave tubing customer service, professional tour services, quick response, 24/7 availability, immediate booking, same day booking, tour consultation, free tour information, tour planning assistance, group booking contact, private tour inquiry, custom tour request"
        ogImage="https://res.cloudinary.com/dbprf7diz/image/upload/w_1200,h_630,c_fill,g_center/v1765772494/GOPR0543_v86qvz.jpg"
        canonical="https://www.cavetubingbelize.bz/contact"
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
              Get In Touch
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl text-jungle-fresh mb-6 mt-2"
            >
              Contact <span className="text-turquoise-primary drop-shadow-[0_0_20px_rgba(26,184,168,0.3)]">Us</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-teal-dark max-w-3xl mx-auto"
            >
              Ready to book your cave tubing adventure? We're here to help plan your perfect Belize experience.
            </motion.p>
          </div>
        </div>
      </section>

      <Contact />

      {/* FAQ Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="text-turquoise-primary tracking-wider uppercase text-sm">FAQ</span>
            <h2 className="text-3xl sm:text-4xl text-jungle-fresh mb-3 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-5">
            {faqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="relative bg-white border border-gray-100 rounded-2xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.10)] hover:shadow-[0_8px_45px_rgba(0,0,0,0.14)] transition-shadow group"
              >
                <div className="flex gap-5">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-10 h-10 rounded-full bg-orange-primary/10 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-orange-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg text-jungle-fresh mb-3">{faq.question}</h3>
                    <p className="text-teal-dark/70 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-white relative overflow-hidden border-t border-gray-100">
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h3 className="text-2xl text-orange-primary mb-4">Need Immediate Assistance?</h3>
          <p className="text-teal-dark/80 mb-8 text-lg">
            For urgent bookings or last-minute questions, call us directly
          </p>
          <a
            href="tel:+5016147601"
            className="inline-flex items-center gap-3 px-10 py-5 bg-white border border-orange-primary/20 rounded-full text-orange-primary text-lg hover:bg-orange-primary hover:text-white transition-all shadow-[0_4px_25px_rgba(231,118,56,0.15)] hover:shadow-[0_6px_40px_rgba(231,118,56,0.25)]"
          >
            <Phone className="w-6 h-6" />
            +501 614-7601
          </a>
        </div>
      </section>

      {/* JSON-LD Schema */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(contactPageSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
    </div>
  );
}
