import { useScrollReveal } from '../hooks/useScrollReveal';
import { ShieldCheck, Users, MapPin, BadgeCheck } from 'lucide-react';

const highlights = [
  { icon: ShieldCheck, text: 'Clean and maintained rooms' },
  { icon: Users, text: 'Helpful staff' },
  { icon: MapPin, text: 'Central location' },
  { icon: BadgeCheck, text: 'Great value for money' },
];

const galleryImages = [
  'https://pix10.agoda.net/hotelImages/34420751/0/2aeaac00576134b21cc8d1552115aee1.jpg?ce=0&s=414x232',
  'https://pix10.agoda.net/hotelImages/34420751/0/857f4c2ae3988d26a9278adbb79735c1.jpg?ce=0&s=414x232',
  'https://content.jdmagicbox.com/comp/satara/v4/9999p2162.2162.230315001547.l6v4/catalogue/hotel-relax-inn-satara-hotels-fmpohuth1t.jpg',
  'https://content.jdmagicbox.com/v2/comp/satara/v4/9999p2162.2162.230315001547.l6v4/catalogue/hotel-relax-inn-sadar-bazar-satara-satara-hotels-imzlzzmrxa-250.jpg',
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-6">
              Welcome to Hotel Relax Inn
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Hotel Relax Inn offers comfortable and convenient accommodation in central Satara near Powai Naka. Whether you are visiting for business or leisure, our well-maintained rooms and attentive service ensure a pleasant stay at an affordable price.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-4 rounded-xl bg-warm-50 border border-warm-100 hover:border-brand-200 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0">
                    <item.icon size={20} className="text-brand-600" />
                  </div>
                  <span className="text-gray-800 font-medium text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <img
                  src={galleryImages[0]}
                  alt="Hotel Relax Inn room"
                  className="w-full h-48 object-cover rounded-2xl shadow-md hover:shadow-lg transition-shadow"
                  loading="lazy"
                />
                <img
                  src={galleryImages[2]}
                  alt="Hotel Relax Inn exterior"
                  className="w-full h-64 object-cover rounded-2xl shadow-md hover:shadow-lg transition-shadow"
                  loading="lazy"
                />
              </div>
              <div className="space-y-3 pt-6">
                <img
                  src={galleryImages[1]}
                  alt="Hotel Relax Inn interior"
                  className="w-full h-64 object-cover rounded-2xl shadow-md hover:shadow-lg transition-shadow"
                  loading="lazy"
                />
                <img
                  src={galleryImages[3]}
                  alt="Hotel Relax Inn building"
                  className="w-full h-48 object-cover rounded-2xl shadow-md hover:shadow-lg transition-shadow"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
