import { ArrowRight, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { BookingModal } from './BookingModal';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'home', path: '/' },
    { name: 'tours', path: '/tours' },
    { name: 'about', path: '/about' },
    { name: 'gallery', path: '/gallery' },
    { name: 'location', path: '/location' },
    { name: 'contact', path: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
    >
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm -z-10"
          onClick={() => setIsMenuOpen(false)}
          style={{ top: 0, left: 0, right: 0, bottom: 0 }}
        />
      )}

      <motion.div
        animate={{ scale: isScrolled ? 0.98 : 1 }}
        transition={{ duration: 0.3 }}
        className={`max-w-7xl mx-auto transition-all duration-300 ${
          isScrolled
            ? 'bg-gradient-to-r from-gray-900/90 via-teal-dark/50 to-gray-900/90 backdrop-blur-xl border border-turquoise-light/20 shadow-2xl shadow-turquoise-primary/20'
            : 'bg-gradient-to-r from-gray-900/70 via-teal-dark/30 to-gray-900/70 backdrop-blur-md border border-white/10 shadow-lg'
        } rounded-2xl`}
      >
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(26,184,168,.1) 20px, rgba(26,184,168,.1) 40px)'
        }}></div>

        <div className="px-6 lg:px-8 relative z-10">
          <div className="flex justify-between items-center py-4">
            <Link to="/">
              <motion.div
                className="flex items-center cursor-pointer"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-white font-bold text-xl tracking-tight">
                  High Temple <span style={{ color: '#c9a84c' }}>Lamanai</span>
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-2 items-center">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-2 transition-colors capitalize group font-semibold ${
                    location.pathname === item.path
                      ? 'text-jungle-fresh'
                      : 'text-gray-300 hover:text-jungle-fresh'
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  <span className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-jungle-fresh to-lime-bright transition-transform duration-300 origin-left ${
                    location.pathname === item.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} />
                </Link>
              ))}
              <motion.button
                onClick={() => setIsBookingModalOpen(true)}
                whileHover={{ scale: 1.03, boxShadow: '0 20px 40px rgba(201,168,76,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold tracking-widest uppercase"
                style={{
                  background: 'linear-gradient(135deg, #c9a84c 0%, #a07820 100%)',
                  color: '#fff',
                  boxShadow: '0 8px 28px rgba(201,168,76,0.35)',
                  letterSpacing: '0.1em',
                }}
                aria-label="Book your Lamanai tour"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden text-white bg-white/5 hover:bg-white/10 p-2 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden pb-4 flex flex-col gap-2 border-t border-white/10 pt-4"
            >
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`block text-left px-4 py-3 rounded-lg capitalize transition-all ${
                      location.pathname === item.path
                        ? 'text-white bg-jungle-green/20'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                onClick={() => { setIsBookingModalOpen(true); setIsMenuOpen(false); }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold tracking-widest uppercase mt-2"
                style={{
                  background: 'linear-gradient(135deg, #c9a84c 0%, #a07820 100%)',
                  color: '#fff',
                  letterSpacing: '0.1em',
                }}
                aria-label="Book your Lamanai tour"
              >
                Book Now
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.nav>
          )}
        </div>
      </motion.div>
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
    </motion.header>
  );
}
