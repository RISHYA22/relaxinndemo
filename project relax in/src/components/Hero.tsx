import { MapPin, Star, Phone, Calendar, ArrowRight } from 'lucide-react';

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://pix10.agoda.net/hotelImages/34420751/0/4980e5e6453ba583c5d3a1f9021be36f.jpg?ce=0&s=1024x768"
          alt="Hotel Relax Inn Satara"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="max-w-3xl">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6 animate-fade-in">
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10">
              <MapPin size={15} className="text-brand-300" />
              <span>Powai Naka, Satara</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10">
              <Star size={15} className="text-amber-400 fill-amber-400" />
              <span>4.8 Rating</span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Comfortable Stay in the Heart of Satara
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-white/85 max-w-2xl mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.15s' }}>
            Clean rooms, friendly service, and a convenient location for business and leisure travellers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={() => handleScroll('#booking')}
              className="group inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white px-8 py-4 rounded-full font-semibold text-base transition-all shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
            >
              <Calendar size={18} />
              Book Your Stay
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href="tel:09404281251"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-semibold text-base transition-all border border-white/20"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>

          {/* Quick Enquiry */}
          <button
            onClick={() => handleScroll('#booking')}
            className="mt-8 inline-flex items-center gap-2 text-white/70 hover:text-white text-sm font-medium transition-colors animate-slide-up"
            style={{ animationDelay: '0.45s' }}
          >
            <span className="w-8 h-px bg-white/30" />
            Quick Enquiry
          </button>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
