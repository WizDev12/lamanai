import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Helmet } from 'react-helmet-async';
import { Calendar, Users, Mail, Phone, User, MapPin, CheckCircle, AlertCircle, Sparkles, Clock, Shield } from 'lucide-react';
import { SEO } from '../components/SEO';
import { TropicalDecor, JungleParticles } from '../components/TropicalDecor';
import { AdventureButton } from '../components/AdventureButton';
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tour: '',
    date: '',
    guests: '',
    pickupLocation: '',
    specialRequests: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Base tour list
  const baseTours = [
    'Cave Tubing Belize',
    'Xunantunich Belize',
    'ATM Cave',
    'Tikal from Belize',
    'Jungle Zip Line',
    '5 Mile Cave Kayaking',
    'Jungle ATV',
    'Crystal Cave',
    'Belize Zoo & Altun Ha',
    'Pine Ridge Package',
    'Caracol Package',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-82fdcca7/booking`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({
          ...formData,
          isComboBooking: formData.tour.includes('+')
        }),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setSubmitStatus('success');
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            phone: '',
            tour: '',
            date: '',
            guests: '2',
            pickupLocation: '',
            specialRequests: '',
          });
          setSubmitStatus('idle');
        }, 5000);
      } else {
        throw new Error(data.error || 'Form submission failed');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Adventure Tour Booking",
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
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 17.208210583648775,
        "longitude": -88.65302392393032
      }
    },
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
      "itemListElement": baseTours.map(tour => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": tour
        }
      }))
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
        "name": "Book Now",
        "item": "https://cavetubingbelize.bz/booking"
      }
    ]
  };

  // WebPage Schema
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Book Your Adventure Tour - Cave Tubing Belize",
    "description": "Book your Belize adventure tour online. Choose from cave tubing, ATM cave, Mayan ruins, zipline, and more. Easy online booking with instant confirmation.",
    "url": "https://cavetubingbelize.bz/booking",
    "mainEntity": {
      "@type": "Service",
      "name": "Adventure Tour Booking Services"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-lime-50 via-turquoise-50 to-orange-50 relative">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(webPageSchema)}
        </script>
      </Helmet>
      <SEO
        title="Book Your Adventure Tour Online | Cave Tubing Belize - Easy Online Booking"
        description="Book your Belize adventure tour online with Cave Tubing Belize. Choose from 11 exciting tours including cave tubing, ATM cave, Mayan ruins, zipline, and more. Easy booking with instant confirmation. Licensed tour operator serving San Ignacio, Belmopan, and Belize City."
        keywords="book cave tubing belize, belize tour booking, cave tubing reservation, book atm cave tour, belize adventure booking, online tour booking belize, cave tubing belize reservation, book mayan ruins tour, zipline booking belize, cave kayaking booking, belize tour packages, adventure tour booking, cave tubing online booking, reserve belize tours, book jungle tours belize, tour operator booking, belize excursion booking, cave tour reservation, instant booking belize, book xunantunich tour, tikal booking from belize, blue hole belize, things to do in belize, blue hole national park, cenotes belize, belize cenotes, belize cave tubing, belize activities, what to do in belize, belize attractions, best things to do in belize, belize tourist attractions, places to visit in belize, best places to visit in belize, belize excursions, cave tubing in belize, atm cave belize, xunantunich belize, mayan ruins belize, hiking in belize, cave tubing belize cost, things to do in san ignacio belize, things to do in belmopan, belize caves, crystal cave belize, belize highlights, belize must do, belize sightseeing, top things to do in belize, san ignacio belize, belmopan belize, cayo belize, hummingbird highway, george price highway, belize city excursion, belize cruise excursions, activities in belize, fun things to do in belize, best place to visit in belize, where to go in belize, adventure tours belize, jungle tours belize, river tubing belize, cave kayaking belize, zipline belize, atv tours belize, caracol belize, tikal from belize, belize zoo, altun ha, pine ridge belize, inland blue hole, cave exploration belize, underground river belize, belize cave systems, mayan archaeological sites, ancient mayan ruins, belize jungle adventures, rainforest tours belize, eco tours belize, nature tours belize, wildlife tours belize, cultural tours belize, historical tours belize, archaeological tours belize, adventure activities belize, outdoor adventures belize, belize tourism, visit belize, explore belize"
        canonical="https://cavetubingbelize.bz/booking"
        ogImage="https://res.cloudinary.com/dbprf7diz/image/upload/w_1200,h_630,c_fill,g_center/v1765772494/GOPR0543_v86qvz.jpg"
      />
      <JungleParticles />

      {/* Hero Section - Same design as Contact Page */}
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
              Secure Online Booking
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl text-jungle-fresh mb-6 mt-2"
            >
              Book Your <span className="text-turquoise-primary drop-shadow-[0_0_20px_rgba(26,184,168,0.3)]">Belize Adventure</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-teal-dark max-w-3xl mx-auto"
            >
              Reserve your spot for an unforgettable journey through ancient caves, lush jungles, and historic Mayan ruins
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main Booking Form Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12">
            {/* Form - Takes 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-white border border-turquoise-primary/10 rounded-3xl p-8 shadow-[0_4px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_50px_rgba(0,0,0,0.15)] transition-shadow">
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-turquoise-primary/10 px-4 py-2 rounded-full mb-4">
                    <Sparkles className="w-5 h-5 text-turquoise-primary" />
                    <span className="text-turquoise-primary tracking-wider uppercase text-sm">Easy Reservation</span>
                  </div>
                  <h2 className="text-3xl text-jungle-fresh mb-2">
                    Start Your Adventure
                  </h2>
                  <p className="text-teal-dark/70">
                    Fill out the form below and we'll confirm your booking within 24 hours
                  </p>
                </div>

                {submitStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 20 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-turquoise-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-10 h-10 text-turquoise-primary" />
                    </div>
                    <h3 className="text-2xl text-jungle-fresh mb-3">
                      Booking Request Sent!
                    </h3>
                    <p className="text-teal-dark/80 max-w-md mx-auto">
                      Thank you for your booking request. We will contact you within 24 hours to confirm your adventure!
                    </p>
                  </motion.div>
                ) : submitStatus === 'error' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 20 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-orange-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="w-10 h-10 text-orange-primary" />
                    </div>
                    <h3 className="text-2xl text-orange-primary mb-3">
                      Submission Failed
                    </h3>
                    <p className="text-teal-dark/80 max-w-md mx-auto mb-4">
                      We're sorry, there was an error submitting your booking. Please try again or contact us directly.
                    </p>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="px-6 py-3 bg-jungle-fresh text-white rounded-xl hover:bg-turquoise-primary transition-colors"
                    >
                      Try Again
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name *"
                        className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white placeholder:text-teal-dark/50"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email Address *"
                          className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white placeholder:text-teal-dark/50"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Phone Number *"
                          className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white placeholder:text-teal-dark/50"
                        />
                      </div>
                    </div>

                    {/* Tour Selection */}
                    <div>
                      <select
                        id="tour"
                        name="tour"
                        required
                        value={formData.tour}
                        onChange={handleChange}
                        className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white cursor-pointer text-teal-dark"
                      >
                        <option value="">Select Your Adventure *</option>
                        {baseTours.map((tour) => (
                          <option key={tour} value={tour}>
                            {tour}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Date and Guests */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        {/* Visual display layer */}
                        <div 
                          className="w-full rounded-xl transition-all duration-300 pointer-events-none flex items-center justify-between px-4 py-4"
                          style={{
                            background: 'rgba(255, 255, 255, 0.85)',
                            border: '1.5px solid rgba(69, 147, 61, 0.2)',
                            color: formData.date ? '#0d3d3d' : 'rgba(13, 61, 61, 0.5)',
                            fontSize: '14px'
                          }}
                        >
                          <span>
                            {formData.date 
                              ? new Date(formData.date + 'T00:00:00').toLocaleDateString('en-US', { 
                                  month: 'long', 
                                  day: 'numeric', 
                                  year: 'numeric' 
                                })
                              : 'Preferred Date *'
                            }
                          </span>
                          <Calendar className="w-5 h-5" style={{ color: '#45933d', opacity: 0.6 }} />
                        </div>
                        
                        {/* Actual invisible date input */}
                        <input
                          type="date"
                          id="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          style={{ zIndex: 10 }}
                          onFocus={(e) => {
                            e.currentTarget.showPicker?.();
                            const visualLayer = e.currentTarget.previousElementSibling as HTMLElement;
                            if (visualLayer) {
                              visualLayer.style.borderColor = '#45933d';
                              visualLayer.style.background = '#ffffff';
                              visualLayer.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                            }
                          }}
                          onBlur={(e) => {
                            const visualLayer = e.currentTarget.previousElementSibling as HTMLElement;
                            if (visualLayer) {
                              visualLayer.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                              visualLayer.style.background = 'rgba(255, 255, 255, 0.85)';
                              visualLayer.style.boxShadow = 'none';
                            }
                          }}
                        />
                      </div>
                      <div>
                        <select
                          id="guests"
                          name="guests"
                          required
                          value={formData.guests}
                          onChange={handleChange}
                          className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white cursor-pointer text-teal-dark"
                        >
                          <option value="">Number of Guests *</option>
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          ))}
                          <option value="10+">10+ Guests (Group)</option>
                        </select>
                      </div>
                    </div>

                    {/* Pickup Location */}
                    <div>
                      <input
                        type="text"
                        id="pickupLocation"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        placeholder="Pickup Location (Optional - Additional Fee Applies)"
                        className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white placeholder:text-teal-dark/50"
                      />
                    </div>

                    {/* Special Requests */}
                    <div>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        rows={4}
                        value={formData.specialRequests}
                        onChange={handleChange}
                        placeholder="Special Requests or Questions (Optional - Dietary restrictions, accessibility needs, etc.)"
                        className="w-full px-4 py-4 rounded-xl border border-turquoise-primary/20 focus:border-turquoise-primary focus:ring-2 focus:ring-turquoise-primary/20 outline-none transition-all bg-white resize-none placeholder:text-teal-dark/50"
                      />
                    </div>

                    {/* Submit Button */}
                    <AdventureButton
                      className="w-full"
                      showIcon={true}
                    >
                      {isSubmitting ? 'Sending Request...' : 'Complete Booking Request'}
                    </AdventureButton>
                    
                    <p className="text-xs text-teal-dark/60 text-center">
                      By submitting, you agree to our terms. We'll contact you within 24 hours to confirm.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Sidebar Info - Takes 1 column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              {/* Contact Info */}
              <div className="bg-white border border-turquoise-primary/10 rounded-3xl p-6 shadow-[0_4px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_50px_rgba(0,0,0,0.15)] transition-shadow">
                <h3 className="text-xl text-jungle-fresh mb-4">
                  Need Help?
                </h3>
                <div className="space-y-4 text-teal-dark/80">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-teal-dark/60">Call us</p>
                      <a href="tel:+5016147601" className="text-jungle-fresh hover:text-turquoise-primary transition-colors">
                        +501-614-7601
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-teal-dark/60">Email us</p>
                      <a href="mailto:info@cavetubingbelize.bz" className="text-jungle-fresh hover:text-turquoise-primary transition-colors break-all">
                        info@cavetubingbelize.bz
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-sm text-teal-dark/60">Response Time</p>
                      <p className="text-jungle-fresh">
                        Within 24 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Book With Us */}
              <div className="bg-gradient-to-br from-turquoise-50 to-orange-50 border border-turquoise-primary/10 rounded-3xl p-6">
                <h3 className="text-xl text-jungle-fresh mb-4">
                  Why Book With Us
                </h3>
                <ul className="space-y-3 text-teal-dark/80 text-sm">
                  <li className="flex items-start gap-2">
                    <Shield className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span>Licensed by Belize Tourism Board</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span>Expert certified local guides</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span>5-star rating with 487+ reviews</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span>All equipment & safety gear included</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span>Flexible cancellation policy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-turquoise-primary flex-shrink-0 mt-0.5" />
                    <span>Small group sizes for personalized experience</span>
                  </li>
                </ul>
              </div>

              {/* Payment Info */}
              <div className="bg-white border border-turquoise-primary/10 rounded-3xl p-6 shadow-[0_4px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_50px_rgba(0,0,0,0.15)] transition-shadow">
                <h3 className="text-xl text-jungle-fresh mb-4">
                  Payment Methods
                </h3>
                <p className="text-sm text-teal-dark/80 mb-3">
                  We accept various payment options for your convenience:
                </p>
                <ul className="space-y-2 text-sm text-teal-dark/70">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-turquoise-primary"></div>
                    <span>Cash (USD & BZD)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-turquoise-primary"></div>
                    <span>Credit Cards (Visa, Mastercard, Amex)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-turquoise-primary"></div>
                    <span>PayPal</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEO Content Section - Popular Activities & Tours */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-turquoise-primary tracking-wider uppercase text-sm">Explore Belize</span>
            <h2 className="text-3xl md:text-4xl text-jungle-fresh mb-3 mt-2">
              Top Things to Do in Belize
            </h2>
            <p className="text-lg text-teal-dark/70 max-w-3xl mx-auto">
              Discover the best attractions and activities in Belize with our expert-guided adventure tours
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Cave Tubing */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-turquoise-primary/10 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
            >
              <h3 className="text-xl text-jungle-fresh mb-3">Cave Tubing Belize</h3>
              <p className="text-sm text-teal-dark/70 leading-relaxed">
                Experience the magical underground river system. Float through ancient Mayan caves on this unforgettable cave tubing adventure along the Hummingbird Highway in Cayo District.
              </p>
            </motion.div>

            {/* ATM Cave */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white border border-turquoise-primary/10 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
            >
              <h3 className="text-xl text-jungle-fresh mb-3">ATM Cave Tour</h3>
              <p className="text-sm text-teal-dark/70 leading-relaxed">
                Explore the legendary Actun Tunichil Muknal cave, one of Belize's most famous attractions. This incredible cave exploration features ancient Mayan artifacts and crystal formations in a pristine underground environment.
              </p>
            </motion.div>

            {/* Mayan Ruins */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white border border-turquoise-primary/10 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
            >
              <h3 className="text-xl text-jungle-fresh mb-3">Xunantunich Mayan Ruins</h3>
              <p className="text-sm text-teal-dark/70 leading-relaxed">
                Visit the magnificent Xunantunich archaeological site in San Ignacio. Climb ancient Mayan temples and discover the rich history of this incredible civilization at one of Belize's best places to visit.
              </p>
            </motion.div>

            {/* Blue Hole & Cenotes */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white border border-turquoise-primary/10 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
            >
              <h3 className="text-xl text-jungle-fresh mb-3">Blue Hole & Cenotes</h3>
              <p className="text-sm text-teal-dark/70 leading-relaxed">
                Swim in pristine natural pools and discover Belize's beautiful cenotes. These natural swimming holes offer crystal-clear waters surrounded by lush rainforest in Blue Hole National Park.
              </p>
            </motion.div>

            {/* Jungle Adventures */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white border border-turquoise-primary/10 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
            >
              <h3 className="text-xl text-jungle-fresh mb-3">Jungle Zipline & Hiking</h3>
              <p className="text-sm text-teal-dark/70 leading-relaxed">
                Soar through the Belizean rainforest canopy on our jungle zipline tour. Perfect for adventure seekers looking for outdoor activities in Belize, combined with scenic hiking trails through pristine nature.
              </p>
            </motion.div>

            {/* Tikal & Caracol */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-white border border-turquoise-primary/10 rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow"
            >
              <h3 className="text-xl text-jungle-fresh mb-3">Tikal & Caracol Expeditions</h3>
              <p className="text-sm text-teal-dark/70 leading-relaxed">
                Journey to the grand Mayan cities of Tikal in Guatemala and Caracol in Belize. Explore towering pyramids, ancient plazas, and archaeological wonders at these UNESCO heritage sites.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional SEO Text Section */}
      <section className="py-16 bg-gradient-to-b from-white to-lime-50 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl text-jungle-fresh mb-4">
              Book Your Belize Adventure Tours Online
            </h2>
            <div className="text-teal-dark/70 space-y-4">
              <p>
                Looking for the <strong>best things to do in Belize</strong>? Our comprehensive tour packages cover all major <strong>Belize tourist attractions</strong> including cave tubing, ATM cave exploration, Mayan ruins tours, and jungle adventures. We serve travelers from <strong>San Ignacio</strong>, <strong>Belmopan</strong>, <strong>Belize City</strong>, and cruise ship passengers looking for authentic <strong>Belize excursions</strong>.
              </p>
              <p>
                As a licensed tour operator in Cayo District, we specialize in <strong>cave tubing in Belize</strong>, offering tours through spectacular underground river systems along the George Price Highway. Our expert guides lead <strong>activities in Belize</strong> ranging from river cave kayaking to zipline canopy tours and cultural experiences at ancient archaeological sites.
              </p>
              <p>
                <strong>What to do in Belize?</strong> Whether you're seeking adventure tours, nature excursions, or cultural exploration, our booking system makes it easy to reserve your spot on the <strong>top things to do in Belize</strong>. From the inland Blue Hole to Crystal Cave, Xunantunich temples to Caracol ruins, we offer the <strong>best places to visit in Belize</strong> with professional guides and comprehensive tour packages.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
