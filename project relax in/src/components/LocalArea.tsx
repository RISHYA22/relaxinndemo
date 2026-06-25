import { useScrollReveal } from '../hooks/useScrollReveal';
import { Landmark, Church, Bus, ShoppingBag, MapPin } from 'lucide-react';

const places = [
  {
    icon: Landmark,
    name: 'Ajinkyatara Fort',
    distance: '2 km',
    description: 'Historic hill fort with panoramic city views.',
  },
  {
    icon: Church,
    name: 'Natraj Mandir',
    distance: '1 km',
    description: 'Popular local temple and cultural landmark.',
  },
  {
    icon: Bus,
    name: 'Satara Bus Stand',
    distance: '500 m',
    description: 'Main bus terminal for city and interstate travel.',
  },
  {
    icon: ShoppingBag,
    name: 'Local Markets',
    distance: '300 m',
    description: 'Bustling bazaars for shopping and street food.',
  },
];

export default function LocalArea() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 lg:py-28 bg-warm-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Nearby</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Explore Satara
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Discover the best of Satara right from our doorstep.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Places List */}
          <div className="space-y-4">
            {places.map((place, i) => (
              <div
                key={place.name}
                className={`flex items-start gap-4 p-5 bg-white rounded-2xl border border-warm-100 hover:border-brand-200 hover:shadow-md transition-all duration-300 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                  <place.icon size={22} className="text-brand-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">{place.name}</h3>
                    <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
                      {place.distance}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">{place.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-lg bg-gray-200 h-80 lg:h-[420px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15182.123456789012!2d73.99345678901234!3d17.686789012345678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2e5e5e5e5e5e5%3A0x5e5e5e5e5e5e5e5e!2sHotel%20Relax%20Inn%2C%20Raviwar%20Peth%2C%20Powai%20Naka%2C%20Satara%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(20%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Hotel Relax Inn Location"
              />
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl shadow-sm">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-brand-600" />
                  <span className="text-sm font-medium text-gray-800">Raviwar Peth, Powai Naka</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
