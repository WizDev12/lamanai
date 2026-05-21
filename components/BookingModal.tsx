import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Mail, Phone, User, MapPin } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { Tour } from '../data/toursData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  tour?: Tour | null;
  availableComboTours?: Tour[];
  preSelectedComboIds?: number[];
}

export function BookingModal({ isOpen, onClose, tour, availableComboTours = [], preSelectedComboIds = [] }: BookingModalProps) {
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
  
  // Track if modal just opened to set initial tour value
  const prevIsOpenRef = useRef(false);

  // Update tour when modal opens
  useEffect(() => {
    if (isOpen && !prevIsOpenRef.current) {
      // Modal just opened, set the initial tour value
      let initialTour = '';
      if (tour) {
        if (preSelectedComboIds.length > 0 && availableComboTours.length > 0) {
          const comboTour = availableComboTours.find(t => t.id === preSelectedComboIds[0]);
          if (comboTour) {
            initialTour = `${tour.title} + ${comboTour.title}`;
          } else {
            initialTour = tour.title;
          }
        } else {
          initialTour = tour.title;
        }
      }
      
      setFormData(prev => ({
        ...prev,
        tour: initialTour
      }));
    }
    prevIsOpenRef.current = isOpen;
  }, [isOpen, tour, preSelectedComboIds, availableComboTours]);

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

  // Generate combo tour options if available
  const comboOptions = tour && availableComboTours.length > 0
    ? availableComboTours.map(comboTour => `${tour.title} + ${comboTour.title}`)
    : [];

  // Combine all tour options
  const allTourOptions = [...baseTours, ...comboOptions];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send to your GoDaddy email via Supabase backend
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
        
        // Reset form after 3 seconds and close modal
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
          onClose();
        }, 3000);
      } else {
        throw new Error(data.error || 'Form submission failed');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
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

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 backdrop-blur-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(13, 61, 61, 0.85) 0%, rgba(13, 61, 61, 0.92) 100%)'
            }}
          />

          {/* Modal Container - Scrollable */}
          <div className="fixed inset-0 z-50 overflow-y-auto pointer-events-none">
            <div className="min-h-screen flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-lg backdrop-blur-[40px] rounded-3xl pointer-events-auto my-6"
                style={{
                  background: 'linear-gradient(165deg, rgba(255, 255, 255, 0.98) 0%, rgba(250, 255, 248, 0.96) 50%, rgba(248, 253, 245, 0.98) 100%)',
                  border: '1px solid rgba(69, 147, 61, 0.12)',
                  boxShadow: '0 32px 96px rgba(13, 61, 61, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.5) inset'
                }}
              >
                {/* Decorative gradient orbs */}
                <div 
                  className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full blur-[60px] pointer-events-none -z-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(69, 147, 61, 0.06) 0%, transparent 70%)'
                  }}
                />
                <div 
                  className="absolute -bottom-[25%] -right-[15%] w-[550px] h-[550px] rounded-full blur-[70px] pointer-events-none -z-10"
                  style={{
                    background: 'radial-gradient(circle, rgba(26, 184, 168, 0.04) 0%, rgba(168, 196, 64, 0.03) 50%, transparent 70%)'
                  }}
                />

                {/* Animated top border accent */}
                <div 
                  className="absolute top-0 left-[10%] right-[10%] h-[3px] rounded-b-[3px]"
                  style={{
                    background: 'linear-gradient(90deg, transparent 0%, rgba(69, 147, 61, 0.4) 20%, rgba(26, 184, 168, 0.5) 50%, rgba(69, 147, 61, 0.4) 80%, transparent 100%)',
                    boxShadow: '0 2px 8px rgba(69, 147, 61, 0.2)'
                  }}
                />

                {/* Close button */}
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="absolute rounded-full cursor-pointer transition-all duration-300 z-10"
                  style={{
                    top: '16px',
                    right: '16px',
                    width: '44px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(69, 147, 61, 0.18)',
                    color: '#45933d',
                    boxShadow: '0 2px 12px rgba(13, 61, 61, 0.08)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 1)';
                    e.currentTarget.style.transform = 'rotate(90deg) scale(1.05)';
                    e.currentTarget.style.color = '#0d3d3d';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(13, 61, 61, 0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.95)';
                    e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
                    e.currentTarget.style.color = '#45933d';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(13, 61, 61, 0.08)';
                  }}
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal content */}
                <div className="p-6 sm:p-8">
                  {/* Header */}
                  <div className="text-center mb-5">
                    <h2 className="text-xl tracking-tight leading-tight" style={{ color: '#0d3d3d', fontWeight: '700', letterSpacing: '-0.02em' }}>
                      Book Your{' '}
                      <span style={{
                        background: 'linear-gradient(135deg, #45933d 0%, #26a69a 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}>
                        Adventure
                      </span>
                    </h2>
                    <p className="text-xs mt-1.5" style={{ color: 'rgba(13, 61, 61, 0.6)', lineHeight: '1.4' }}>
                      {formData.tour.includes('+') ? '🎉 Booking a combo package!' : 'Fill out the form below to get started'}
                    </p>
                  </div>

                  {submitStatus === 'success' ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: "spring", damping: 20 }}
                      className="text-center py-16"
                    >
                      <h3 className="text-2xl mb-3" style={{ color: '#0d3d3d', fontWeight: '700', letterSpacing: '-0.01em' }}>
                        Booking Sent!
                      </h3>
                      <p className="text-sm max-w-sm mx-auto px-4" style={{ color: 'rgba(13, 61, 61, 0.65)', lineHeight: '1.6' }}>
                        Thank you for your request. We will contact you shortly to confirm your booking.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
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
                          className="w-full rounded-xl transition-all duration-300 outline-none"
                          style={{
                            background: 'rgba(255, 255, 255, 0.85)',
                            border: '1.5px solid rgba(69, 147, 61, 0.2)',
                            color: '#0d3d3d',
                            fontSize: '14px',
                            padding: '12px 14px'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#45933d';
                            e.target.style.background = '#ffffff';
                            e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                            e.target.style.boxShadow = 'none';
                          }}
                        />
                      </div>

                      {/* Email and Phone */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email Address *"
                            className="w-full rounded-xl transition-all duration-300 outline-none"
                            style={{
                              background: 'rgba(255, 255, 255, 0.85)',
                              border: '1.5px solid rgba(69, 147, 61, 0.2)',
                              color: '#0d3d3d',
                              fontSize: '14px',
                              padding: '12px 14px'
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = '#45933d';
                              e.target.style.background = '#ffffff';
                              e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                              e.target.style.boxShadow = 'none';
                            }}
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
                            className="w-full rounded-xl transition-all duration-300 outline-none"
                            style={{
                              background: 'rgba(255, 255, 255, 0.85)',
                              border: '1.5px solid rgba(69, 147, 61, 0.2)',
                              color: '#0d3d3d',
                              fontSize: '14px',
                              padding: '12px 14px'
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = '#45933d';
                              e.target.style.background = '#ffffff';
                              e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                              e.target.style.boxShadow = 'none';
                            }}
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
                          className="w-full rounded-xl transition-all duration-300 outline-none cursor-pointer appearance-none"
                          style={{
                            background: 'rgba(255, 255, 255, 0.85)',
                            border: '1.5px solid rgba(69, 147, 61, 0.2)',
                            color: formData.tour === '' ? 'rgba(13, 61, 61, 0.5)' : '#0d3d3d',
                            fontSize: '14px',
                            padding: '12px 36px 12px 14px',
                            backgroundPosition: 'right 14px center'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#45933d';
                            e.target.style.background = '#ffffff';
                            e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                            e.target.style.boxShadow = 'none';
                          }}
                        >
                          <option value="">Select Your Adventure *</option>
                          {allTourOptions.map((tour) => (
                            <option key={tour} value={tour}>
                              {tour}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Date and Guests */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="relative">
                          {/* Visual display layer */}
                          <div 
                            className="w-full rounded-xl transition-all duration-300 pointer-events-none flex items-center justify-between"
                            style={{
                              background: 'rgba(255, 255, 255, 0.85)',
                              border: '1.5px solid rgba(69, 147, 61, 0.2)',
                              color: formData.date ? '#0d3d3d' : 'rgba(13, 61, 61, 0.5)',
                              fontSize: '14px',
                              padding: '12px 14px'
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
                            id="modal-date"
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
                            className="w-full rounded-xl transition-all duration-300 outline-none cursor-pointer appearance-none"
                            style={{
                              background: 'rgba(255, 255, 255, 0.85)',
                              border: '1.5px solid rgba(69, 147, 61, 0.2)',
                              color: formData.guests === '' ? 'rgba(13, 61, 61, 0.5)' : '#0d3d3d',
                              fontSize: '14px',
                              padding: '12px 36px 12px 14px',
                              backgroundPosition: 'right 14px center'
                            }}
                            onFocus={(e) => {
                              e.target.style.borderColor = '#45933d';
                              e.target.style.background = '#ffffff';
                              e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                            }}
                            onBlur={(e) => {
                              e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                              e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                              e.target.style.boxShadow = 'none';
                            }}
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
                          className="w-full rounded-xl transition-all duration-300 outline-none"
                          style={{
                            background: 'rgba(255, 255, 255, 0.85)',
                            border: '1.5px solid rgba(69, 147, 61, 0.2)',
                            color: '#0d3d3d',
                            fontSize: '14px',
                            padding: '12px 14px'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#45933d';
                            e.target.style.background = '#ffffff';
                            e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                            e.target.style.boxShadow = 'none';
                          }}
                        />
                      </div>

                      {/* Special Requests */}
                      <div>
                        <textarea
                          id="specialRequests"
                          name="specialRequests"
                          rows={3}
                          value={formData.specialRequests}
                          onChange={handleChange}
                          placeholder="Special Requests (Optional - Dietary restrictions, accessibility needs, etc.)"
                          className="w-full rounded-xl transition-all duration-300 outline-none resize-none"
                          style={{
                            background: 'rgba(255, 255, 255, 0.85)',
                            border: '1.5px solid rgba(69, 147, 61, 0.2)',
                            color: '#0d3d3d',
                            fontFamily: 'inherit',
                            fontSize: '14px',
                            lineHeight: '1.5',
                            minHeight: '80px',
                            padding: '12px 14px'
                          }}
                          onFocus={(e) => {
                            e.target.style.borderColor = '#45933d';
                            e.target.style.background = '#ffffff';
                            e.target.style.boxShadow = '0 0 0 3px rgba(69, 147, 61, 0.08)';
                          }}
                          onBlur={(e) => {
                            e.target.style.borderColor = 'rgba(69, 147, 61, 0.2)';
                            e.target.style.background = 'rgba(255, 255, 255, 0.85)';
                            e.target.style.boxShadow = 'none';
                          }}
                        />
                      </div>

                      {/* Submit Buttons */}
                      <div className="flex flex-col sm:flex-row" style={{ paddingTop: '8px', gap: '10px' }}>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 text-white text-sm rounded-xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                          style={{
                            background: 'linear-gradient(135deg, #26a69a 0%, #0d6e6e 100%)',
                            boxShadow: '0 4px 16px rgba(38, 166, 154, 0.25)',
                            fontWeight: '600',
                            letterSpacing: '0.02em',
                            padding: '14px 20px'
                          }}
                          onMouseEnter={(e) => {
                            if (!isSubmitting) {
                              e.currentTarget.style.boxShadow = '0 6px 20px rgba(38, 166, 154, 0.35)';
                              e.currentTarget.style.transform = 'translateY(-1px)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 16px rgba(38, 166, 154, 0.25)';
                            e.currentTarget.style.transform = 'translateY(0)';
                          }}
                        >
                          {isSubmitting ? '✓ Sending...' : '🚀 Submit Request'}
                        </button>
                        <button
                          type="button"
                          onClick={onClose}
                          className="text-sm rounded-xl transition-all duration-300"
                          style={{
                            background: 'rgba(255, 255, 255, 0.8)',
                            border: '1.5px solid rgba(69, 147, 61, 0.25)',
                            color: '#45933d',
                            fontWeight: '600',
                            letterSpacing: '0.02em',
                            padding: '14px 20px'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#ffffff';
                            e.currentTarget.style.borderColor = '#45933d';
                            e.currentTarget.style.color = '#0d3d3d';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.8)';
                            e.currentTarget.style.borderColor = 'rgba(69, 147, 61, 0.25)';
                            e.currentTarget.style.color = '#45933d';
                          }}
                        >
                          Cancel
                        </button>
                      </div>

                      {/* Privacy Notice */}
                      <div className="rounded-xl" style={{
                        background: 'rgba(69, 147, 61, 0.04)',
                        border: '1px solid rgba(69, 147, 61, 0.12)',
                        padding: '10px 12px',
                        marginTop: '8px'
                      }}>
                        <p className="text-xs text-center" style={{ color: 'rgba(13, 61, 61, 0.65)', lineHeight: '1.5', margin: '0' }}>
                          By submitting, you agree to our terms. We'll contact you within 24 hours.
                        </p>
                      </div>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
