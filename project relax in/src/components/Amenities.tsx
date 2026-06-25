import { useScrollReveal } from '../hooks/useScrollReveal';
import {
  Wifi,
  Clock,
  Sparkles,
  CigaretteOff,
  Bath,
  Car,
  AlarmClock,
  ScanLine,
} from 'lucide-react';

const amenities = [
  { icon: Wifi, label: 'Free Wi-Fi', desc: 'High-speed internet in all rooms' },
  { icon: Clock, label: '24/7 Front Desk', desc: 'Round-the-clock assistance' },
  { icon: Sparkles, label: 'Daily Housekeeping', desc: 'Fresh and clean every day' },
  { icon: CigaretteOff, label: 'Non-smoking Rooms', desc: 'Clean air environment' },
  { icon: Bath, label: 'Private Bathrooms', desc: 'Attached bath in every room' },
  { icon: Car, label: 'Parking Information', desc: 'Parking assistance available' },
  { icon: AlarmClock, label: 'Wake-up Service', desc: 'On-request wake-up calls' },
  { icon: ScanLine, label: 'Contactless Check-in', desc: 'Quick and easy arrival' },
];

export default function Amenities() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="amenities" className="py-20 lg:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Facilities</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Amenities
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Everything you need for a comfortable and hassle-free stay.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {amenities.map((item, i) => (
            <div
              key={item.label}
              className={`group p-6 rounded-2xl bg-warm-50 border border-warm-100 hover:border-brand-200 hover:bg-brand-50/50 transition-all duration-300 text-center ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:bg-brand-100 transition-colors">
                <item.icon size={26} className="text-brand-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{item.label}</h3>
              <p className="text-gray-500 text-xs sm:text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
