import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { 
  Ship, 
  Clock, 
  DollarSign, 
  MapPin, 
  CheckCircle, 
  Users, 
  Camera,
  Shirt,
  AlertCircle,
  TrendingDown,
  Calendar,
  Navigation
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { TropicalDecor, JungleParticles } from '../components/TropicalDecor';
import { OptimizedImage } from '../components/OptimizedImage';
import { Link } from 'react-router-dom';
import { AdventureButton } from '../components/AdventureButton';

export function CruiseShipTourPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What does the Cave Tubing Tour include?",
      answer: "The tour includes transportation to and from the Cruise Ship Terminal, gear, and your private guide. Everything you need for an amazing adventure!"
    },
    {
      question: "What should I bring?",
      answer: "Please bring along towels, change of clothes, insect repellent, sunscreen, and your cameras to capture the moment!"
    },
    {
      question: "What should I wear?",
      answer: "Swimwear or lightweight clothing that can get wet, sneakers or water shoes (also available at the park for rental)."
    },
    {
      question: "How long will this entire adventure take?",
      answer: "The Cave Tubing itself is about 2.5-3 hours long. With transportation time to and from The Caves Branch Reserve, we are looking at 4 hours total to complete everything from pickup to dropping you off at the Terminal!"
    },
    {
      question: "What are the Prices?",
      answer: "The flat rate for cave tubing is $50 USD per person and this includes your private guide and gear. The Zipline costs $45 USD per person and both combined will cost you $95 USD per person. However, an additional fee is charged for transportation to and from the Belize Cruise Ship Terminal. This extra fee is per person and depends on the amount of persons in your group - the more persons, the less the transportation fee per person."
    },
    {
      question: "How to Reserve?",
      answer: "Reserving this tour is as easy as filling out the booking form and selecting the Cruise Ship Guest option. We'll handle all the details!"
    }
  ];

  // TouristTrip Schema
  const touristTripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "name": "Belize Cruise Ship Cave Tubing Excursion",
    "description": "Book cave tubing directly with local operators and save up to 50% compared to cruise ship prices. Perfect for cruise passengers with limited time in Belize.",
    "url": "https://cavetubingbelize.bz/cruise-ship-tours",
    "touristType": "Cruise Ship Passengers",
    "itinerary": {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "TouristAttraction",
            "name": "Pickup at Cruise Terminal Fort Street"
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "TouristAttraction",
            "name": "Cave Tubing at Caves Branch Reserve"
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "TouristAttraction",
            "name": "Return to Cruise Terminal"
          }
        }
      ]
    },
    "offers": {
      "@type": "Offer",
      "price": "50",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
      "validFrom": "2024-01-01"
    },
    "provider": {
      "@type": "TouristAttractionBusiness",
      "name": "Cave Tubing Belize",
      "telephone": "+501-614-7601",
      "email": "info@cavetubingbelize.bz"
    }
  };

  // Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Cruise Ship Shore Excursion",
    "provider": {
      "@type": "TouristAttractionBusiness",
      "name": "Cave Tubing Belize",
      "url": "https://cavetubingbelize.bz",
      "telephone": "+501-614-7601",
      "email": "info@cavetubingbelize.bz",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "37 Miles George Price Highway, Frank's Eddy Village",
        "addressLocality": "Cayo District",
        "addressRegion": "Cayo District",
        "addressCountry": "BZ"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": "Belize City"
    },
    "audience": {
      "@type": "PeopleAudience",
      "audienceType": "Cruise Ship Passengers"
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
        "item": "https://cavetubingbelize.bz"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Cruise Ship Tours",
        "item": "https://cavetubingbelize.bz/cruise-ship-tours"
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-turquoise-50 to-white relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(touristTripSchema)}
        </script>
         {/* <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script> */}
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <SEO
        title="Cruise Ship Cave Tubing Tours Belize | Save 50% vs Cruise Prices | Local Expert Guides"
        description="Book cave tubing directly and save up to 50% compared to cruise ship excursion prices! Perfect 4-hour tour for cruise passengers visiting Belize City. Same parks, same caves, local prices. Expert guides, hassle-free pickup from Fort Street Terminal."
        keywords="belize cruise ship excursions, cruise ship tours belize, belize city cruise terminal tours, cave tubing cruise excursion, shore excursions belize, cruise ship cave tubing, belize cruise port tours, carnival cruise belize excursions, royal caribbean belize tours, norwegian cruise belize, princess cruises belize, celebrity cruises belize, holland america belize, belize cruise port activities, fort street terminal tours, cruise ship tender belize, belize day tours cruise passengers, short belize tours, 4 hour belize excursion, cave tubing from cruise port, save money belize excursions, local belize tours, cheap cruise excursions belize, best cruise ship tours belize, independent tours belize, book tours before cruise, belize city port excursions, things to do belize cruise port, belize cruise ship schedule, tender port belize, belize harbour tours"
        canonical="https://cavetubingbelize.bz/cruise-ship-tours"
        ogImage="https://res.cloudinary.com/dbprf7diz/image/upload/w_1200,h_630,c_fill,g_center/v1765772494/GOPR0543_v86qvz.jpg"
      />
      <JungleParticles />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <OptimizedImage
            src="https://res.cloudinary.com/dbprf7diz/image/upload/v1765772494/GOPR0543_v86qvz.jpg"
            size="hero"
            alt="Cruise Ship Cave Tubing Excursion Belize"
            className="w-full h-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/75 via-gray-900/65 to-gray-900/85"></div>
        </div>

        <motion.div
          className="absolute top-0 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(26, 184, 168, 0.25) 0%, rgba(168, 196, 64, 0.15) 50%, transparent 70%)"
          }}
          animate={{
            y: [0, 70, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 14,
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
            <div className="inline-flex items-center gap-2 bg-orange-primary/20 backdrop-blur-md border border-orange-primary/40 px-5 py-2.5 rounded-full mb-6">
              <Ship className="w-5 h-5 text-orange-primary" />
              <span className="text-orange-primary tracking-wider uppercase text-sm">Cruise Ship Special</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-white mb-6 leading-tight">
              Save Up to <span className="text-orange-primary">50%</span> on Cave Tubing<br />
              <span className="text-turquoise-light">Book Local, Not Through Your Ship</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              Same exact parks, same cave systems, expert local guides — but at <strong>local prices</strong> instead of cruise ship markup!
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-turquoise-light" />
                  <span className="text-white text-sm">Only 4 Hours Total</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl">
                <div className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5 text-lime-primary" />
                  <span className="text-white text-sm">Local Rates</span>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl">
                <div className="flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-orange-primary" />
                  <span className="text-white text-sm">Fort Street Pickup</span>
                </div>
              </div>
            </div>

            <Link to="/booking">
              <AdventureButton showIcon={false} className="text-lg px-10 py-5">
                Book Your Cruise Excursion Now
              </AdventureButton>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Price Comparison Section */}
      <section className="py-20 relative overflow-hidden">
        <TropicalDecor position="top-left" size="lg" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-4">
              Why Book <span className="text-turquoise-primary">Directly With Us?</span>
            </h2>
            <p className="text-xl text-teal-dark/70 max-w-3xl mx-auto">
              Here's the truth about cruise ship excursions in Belize
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Cruise Ship Booking */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-red-50/60 backdrop-blur-md rounded-2xl p-8 border-2 border-red-200 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-1 text-sm">
                Expensive
              </div>
              <div className="text-center mb-6">
                <Ship className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h3 className="text-2xl text-red-700 mb-2">
                  Cruise Ship Booking
                </h3>
                <div className="text-4xl text-red-600 mb-2">
                  $100-120<span className="text-lg">/person</span>
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-red-700 text-sm">Same exact national park location</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-red-700 text-sm">Same cave systems and trails</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-red-700 text-sm">Double the price for identical experience</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-red-700 text-sm">Large groups, less personal attention</span>
                </li>
              </ul>
            </motion.div>

            {/* Local Booking */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-green-50 to-turquoise-50 backdrop-blur-md rounded-2xl p-8 border-2 border-turquoise-primary relative overflow-hidden shadow-[0_8px_40px_rgba(38,166,154,0.2)]"
            >
              <div className="absolute top-0 right-0 bg-turquoise-primary text-white px-4 py-1 text-sm">
                Best Value!
              </div>
              <div className="text-center mb-6">
                <CheckCircle className="w-16 h-16 text-turquoise-primary mx-auto mb-4" />
                <h3 className="text-2xl text-jungle-fresh mb-2">
                  Book Local With Us
                </h3>
                <div className="text-4xl text-turquoise-primary mb-2">
                  $50<span className="text-lg">/person</span>
                </div>
                <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  Save $50-70 per person!
                </div>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80 text-sm">Same parks & cave systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80 text-sm">Expert local guides</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80 text-sm">Local prices, not tourist markup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80 text-sm">Smaller groups, personalized service</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80 text-sm">Direct support to local business</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works - Timeline */}
      <section className="py-20 bg-white/40 backdrop-blur-sm relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-4">
              Your 4-Hour <span className="text-turquoise-primary">Adventure Timeline</span>
            </h2>
            <p className="text-xl text-teal-dark/70 max-w-3xl mx-auto">
              We know your time is limited. Here's exactly how we make the most of it!
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {/* Timeline Item 1 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex gap-6 mb-12"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-turquoise-primary to-turquoise-600 rounded-full flex items-center justify-center text-white shadow-lg">
                  <span className="text-xl">1</span>
                </div>
              </div>
              <div className="flex-1 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-turquoise-primary/20">
                <h3 className="text-xl text-jungle-fresh mb-2 flex items-center gap-2">
                  <Ship className="w-5 h-5" />
                  Tender to Shore (15-20 min)
                </h3>
                <p className="text-teal-dark/70">
                  Your cruise ship anchors in Belize Harbor. Take the tender boat to Fort Street Terminal. This is a quick 15-20 minute ride provided by your cruise line.
                </p>
              </div>
            </motion.div>

            {/* Timeline Item 2 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex gap-6 mb-12"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-turquoise-primary to-turquoise-600 rounded-full flex items-center justify-center text-white shadow-lg">
                  <span className="text-xl">2</span>
                </div>
              </div>
              <div className="flex-1 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-turquoise-primary/20">
                <h3 className="text-xl text-jungle-fresh mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Meet Your Guide at Terminal 1 Exit
                </h3>
                <p className="text-teal-dark/70">
                  Look for our guide holding a sign with your group leader's name outside Terminal 1 exit on Fort Street. Easy to find, no confusion!
                </p>
                <div className="mt-3 bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <p className="text-sm text-orange-700">
                    <strong>Pro Tip:</strong> Ask other cruise passengers to join your group for group discounts and lower per-person transportation fees!
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Timeline Item 3 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex gap-6 mb-12"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-primary to-orange-600 rounded-full flex items-center justify-center text-white shadow-lg">
                  <span className="text-xl">3</span>
                </div>
              </div>
              <div className="flex-1 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-turquoise-primary/20">
                <h3 className="text-xl text-jungle-fresh mb-2 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Cave Tubing Adventure (2.5-3 hours)
                </h3>
                <p className="text-teal-dark/70 mb-3">
                  Experience Belize's #1 requested tour! Float through ancient Mayan cave systems on your inner tube. Your expert guide will lead you through the same caves at the same national park that cruise ship tours use.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-teal-dark/70">All gear included</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-teal-dark/70">Private guide</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Timeline Item 4 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-6"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-turquoise-primary to-jungle-fresh rounded-full flex items-center justify-center text-white shadow-lg">
                  <span className="text-xl">4</span>
                </div>
              </div>
              <div className="flex-1 bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-turquoise-primary/20">
                <h3 className="text-xl text-jungle-fresh mb-2 flex items-center gap-2">
                  <Navigation className="w-5 h-5" />
                  Back to Terminal on Time
                </h3>
                <p className="text-teal-dark/70">
                  We drop you off at Fort Street Terminal with plenty of time to spare. Total adventure time: <strong>4 hours from pickup to drop-off</strong>. You'll be back to your ship stress-free!
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 relative overflow-hidden">
        <TropicalDecor position="bottom-right" size="lg" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-4">
              Simple, <span className="text-turquoise-primary">Transparent Pricing</span>
            </h2>
            <p className="text-xl text-teal-dark/70 max-w-3xl mx-auto">
              No hidden fees, no surprises — just local rates
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Cave Tubing Only */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-turquoise-primary/20 text-center"
            >
              <div className="mb-4">
                <div className="text-4xl text-jungle-fresh mb-2">$50</div>
                <div className="text-teal-dark/60 text-sm">per person</div>
              </div>
              <h3 className="text-xl text-jungle-fresh mb-4">Cave Tubing</h3>
              <ul className="space-y-3 text-left mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Private guide</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">All gear & equipment</span>
                </li>
              </ul>
            </motion.div>

            {/* Zipline Only */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-turquoise-primary/20 text-center"
            >
              <div className="mb-4">
                <div className="text-4xl text-jungle-fresh mb-2">$45</div>
                <div className="text-teal-dark/60 text-sm">per person</div>
              </div>
              <h3 className="text-xl text-jungle-fresh mb-4">Zipline</h3>
              <ul className="space-y-3 text-left mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Jungle canopy adventure</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Safety equipment included</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Expert instruction</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Thrilling experience</span>
                </li>
              </ul>
            </motion.div>

            {/* Combo Package */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-gradient-to-br from-turquoise-50 to-lime-50 rounded-2xl p-8 shadow-[0_8px_40px_rgba(38,166,154,0.2)] border-2 border-turquoise-primary text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-turquoise-primary text-white px-3 py-1 text-xs">
                Best Deal
              </div>
              <div className="mb-4">
                <div className="text-4xl text-turquoise-primary mb-2">$95</div>
                <div className="text-teal-dark/60 text-sm">per person</div>
              </div>
              <h3 className="text-xl text-jungle-fresh mb-4">Combo Package</h3>
              <ul className="space-y-3 text-left mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Cave Tubing + Zipline</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">All inclusions from both</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70">Ultimate adventure combo</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-teal-dark/70 font-semibold">Save $10!</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Transportation Note */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 max-w-3xl mx-auto bg-orange-50/80 backdrop-blur-md border border-orange-200 rounded-2xl p-6"
          >
            <div className="flex items-start gap-3">
              <DollarSign className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-lg text-orange-700 mb-2">Transportation Fee</h4>
                <p className="text-sm text-orange-600 leading-relaxed">
                  An additional transportation fee applies for pickup/drop-off from the Belize Cruise Ship Terminal. This fee is <strong>per person</strong> and depends on your group size — <strong>the more people in your group, the lower the per-person fee</strong>. We encourage you to ask other cruise passengers to join your group for maximum savings!
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white/40 backdrop-blur-sm relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-4">
              Frequently Asked <span className="text-turquoise-primary">Questions</span>
            </h2>
            <p className="text-xl text-teal-dark/70">
              Everything you need to know before booking
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-md rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-turquoise-primary/20 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-turquoise-primary/5 transition-colors"
                >
                  <span className="text-lg text-jungle-fresh pr-4">
                    {faq.question}
                  </span>
                  <div className={`transform transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-turquoise-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6 text-teal-dark/70 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Bring Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-4">
              What to <span className="text-turquoise-primary">Bring & Wear</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* What to Bring */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-turquoise-primary/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <Camera className="w-8 h-8 text-turquoise-primary" />
                <h3 className="text-2xl text-jungle-fresh">What to Bring</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Towels</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Change of clothes</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Insect repellent</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Sunscreen (reef-safe preferred)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Camera or waterproof phone case</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Cash for tips (optional)</span>
                </li>
              </ul>
            </motion.div>

            {/* What to Wear */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/70 backdrop-blur-md rounded-2xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.12)] border border-turquoise-primary/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <Shirt className="w-8 h-8 text-jungle-fresh" />
                <h3 className="text-2xl text-jungle-fresh">What to Wear</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-jungle-fresh flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Swimwear (under clothes)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-jungle-fresh flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Lightweight clothing that can get wet</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-jungle-fresh flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Water shoes or sneakers (rentals available)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-jungle-fresh flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Hat or cap for sun protection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-jungle-fresh flex-shrink-0 mt-0.5" />
                  <span className="text-teal-dark/80">Avoid flip-flops (safety hazard on trails)</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <TropicalDecor position="top-left" size="lg" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-turquoise-50 to-lime-50 rounded-3xl p-12 shadow-[0_12px_48px_rgba(38,166,154,0.25)] border border-turquoise-primary/20"
          >
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-4">
              Ready to Save & Experience Belize?
            </h2>
            <p className="text-xl text-teal-dark/70 mb-8 max-w-2xl mx-auto">
              Book your cruise ship excursion directly with us and enjoy <strong>local prices, expert guides</strong>, and an unforgettable adventure!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking">
                <AdventureButton showIcon={false} className="px-10 py-5">
                  Book Your Adventure Now
                </AdventureButton>
              </Link>
              <Link
                to="/contact"
                className="inline-block px-10 py-5 bg-white text-jungle-fresh rounded-2xl border-2 border-jungle-fresh shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                Have Questions? Contact Us
              </Link>
            </div>
            <p className="text-sm text-teal-dark/60 mt-6">
              ⏱️ <strong>Only 4 hours total</strong> • 💰 <strong>Save up to 50%</strong> • ⭐ <strong>5-star local guides</strong>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
