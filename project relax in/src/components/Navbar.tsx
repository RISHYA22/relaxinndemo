import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Booking', href: '#booking' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button onClick={() => handleNav('#home')} className="flex items-center gap-2 group">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${scrolled ? 'bg-brand-600' : 'bg-white/20 backdrop-blur-sm'}`}>
            <span className={`font-display font-bold text-lg ${scrolled ? 'text-white' : 'text-white'}`}>R</span>
          </div>
          <div className="text-left">
            <span className={`block font-display font-semibold text-lg leading-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Hotel Relax Inn
            </span>
            <span className={`block text-xs transition-colors ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
              Satara, Maharashtra
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`text-sm font-medium transition-colors hover:opacity-80 ${
                scrolled ? 'text-gray-700 hover:text-brand-600' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNav('#booking')}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              scrolled
                ? 'bg-brand-600 text-white hover:bg-brand-700'
                : 'bg-white text-brand-700 hover:bg-white/90'
            }`}
          >
            Book Now
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="tel:09404281251"
            className={`p-2.5 rounded-full transition-colors ${scrolled ? 'bg-brand-50 text-brand-600' : 'bg-white/20 text-white'}`}
          >
            <Phone size={18} />
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`p-2.5 rounded-full transition-colors ${scrolled ? 'bg-gray-100 text-gray-800' : 'bg-white/20 text-white'}`}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="block w-full text-left px-4 py-3 text-gray-700 font-medium rounded-lg hover:bg-brand-50 hover:text-brand-600 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#booking')}
              className="w-full mt-2 px-5 py-3 bg-brand-600 text-white rounded-full font-semibold hover:bg-brand-700 transition-colors"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
