import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
} from "lucide-react";
import { AdventureButton } from "./AdventureButton";
import { useState } from "react";
import { projectId, publicAnonKey } from '../utils/supabase/info';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send to your GoDaddy email via Supabase backend
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-82fdcca7/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
        
        setTimeout(() => setSubmitStatus('idle'), 3000);
      } else {
        throw new Error(data.error || 'Form submission failed');
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl text-jungle-fresh mb-6">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-primary/10 rounded-lg flex items-center justify-center border border-teal-primary/20">
                  <Phone className="w-6 h-6 text-teal-primary" />
                </div>
                <div>
                  <h4 className="text-jungle-fresh mb-1">Phone</h4>
                  <a
                    href="tel:+5016147601"
                    className="text-teal-dark/70 hover:text-teal-primary transition-colors"
                  >
                    +501 614-7601
                  </a>
                   <a
                    href="tel:+5016390074"
                    className="text-teal-dark/70 hover:text-teal-primary transition-colors"
                  >
                     +501 639-0074
                  </a>
                  <p className="text-sm text-teal-dark/50 mt-1">Available 24/7</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-primary/10 rounded-lg flex items-center justify-center border border-teal-primary/20">
                  <Mail className="w-6 h-6 text-teal-primary" />
                </div>
                <div>
                  <h4 className="text-jungle-fresh mb-1">Email</h4>
                  <a
                    href="mailto:info@cavetubingbelize.bz"
                    className="text-teal-dark/70 hover:text-teal-primary transition-colors"
                  >
                    info@cavetubingbelize.bz
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-primary/10 rounded-lg flex items-center justify-center border border-teal-primary/20">
                  <MapPin className="w-6 h-6 text-teal-primary" />
                </div>
                <div>
                  <h4 className="text-jungle-fresh mb-1">Location</h4>
                  <p className="text-teal-dark/70">
                    Mile 41, Hummingbird Highway
                    <br />
                    Belize, Central America
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-jungle-fresh mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-teal-primary/10 rounded-lg flex items-center justify-center border border-teal-primary/20 hover:bg-teal-primary hover:border-teal-primary hover:text-white text-teal-primary transition-all"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-teal-primary/10 rounded-lg flex items-center justify-center border border-teal-primary/20 hover:bg-teal-primary hover:border-teal-primary hover:text-white text-teal-primary transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-[0_4px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_50px_rgba(0,0,0,0.15)] transition-shadow">
            <h3 className="text-2xl text-jungle-fresh mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-teal-dark mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary focus:border-teal-primary text-jungle-fresh placeholder-gray-400"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-teal-dark mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary focus:border-teal-primary text-jungle-fresh placeholder-gray-400"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-teal-dark mb-2"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary focus:border-teal-primary text-jungle-fresh placeholder-gray-400"
                  placeholder="Your phone number"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-teal-dark mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-primary focus:border-teal-primary resize-none text-jungle-fresh placeholder-gray-400"
                  placeholder="Tell us about your tour preferences..."
                ></textarea>
              </div>

              <AdventureButton className="w-full !py-3" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </AdventureButton>
            </form>
            {submitStatus === 'success' && (
              <p className="text-green-500 mt-4">Message sent successfully!</p>
            )}
            {submitStatus === 'error' && (
              <p className="text-red-500 mt-4">Failed to send message. Please try again.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
