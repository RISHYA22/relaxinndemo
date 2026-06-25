import { useScrollReveal } from '../hooks/useScrollReveal';
import { Sparkles, MapPin, HeartHandshake, Wallet } from 'lucide-react';

const reasons = [
  {
    icon: Sparkles,
    title: 'Clean Rooms',
    description: 'Comfortable and well-maintained rooms with daily housekeeping.',
  },
  {
    icon: MapPin,
    title: 'Prime Location',
    description: 'Easy access to Satara city, markets, and transport hubs.',
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Service',
    description: 'Helpful staff dedicated to making your stay pleasant.',
  },
  {
    icon: Wallet,
    title: 'Value Stay',
    description: 'Affordable comfort without compromising on quality.',
  },
];

export default function WhyChooseUs() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 lg:py-28 bg-brand-900 text-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-300 font-semibold text-sm uppercase tracking-wider">Our Strengths</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Why Guests Choose Hotel Relax Inn
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, i) => (
            <div
              key={reason.title}
              className={`group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-brand-500/20 flex items-center justify-center mb-5 group-hover:bg-brand-500/30 transition-colors">
                <reason.icon size={28} className="text-brand-300" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
