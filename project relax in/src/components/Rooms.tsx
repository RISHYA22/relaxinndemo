import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Wifi, Bath, Sparkles, Users, ChevronLeft, ChevronRight, Check } from 'lucide-react';

const rooms = [
  {
    name: 'Standard Room',
    description: 'Comfortable stay',
    image: 'https://gos3.ibcdn.com/33a29098270411ed81440a58a9feac02.jpg',
    features: ['Private bathroom', 'Wi-Fi', 'Housekeeping', 'TV'],
    price: 'From ₹599',
  },
  {
    name: 'Deluxe Room',
    description: 'Spacious room with better comfort',
    image: 'https://pix3.agoda.net/hotelimages/30186819/0/442e402f2d9b5be052512ec34fe5fcda.jpg?s=1200x&ca=26&ce=0',
    features: ['Spacious layout', 'Modern facilities', 'Premium bedding', 'AC'],
    price: 'From ₹799',
  },
  {
    name: 'Family Room',
    description: 'Suitable for families with more space',
    image: 'https://pix1.agoda.net/hotelimages/59141667/0/c29c2f5a780aa40cb3e4a9d0765995a5.jpg?s=1200x&ce=0',
    features: ['Extra space', 'Multiple beds', 'Family-friendly', 'AC'],
    price: 'From ₹1,199',
  },
];

export default function Rooms() {
  const { ref, isVisible } = useScrollReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((i) => (i + 1) % rooms.length);
  const prev = () => setActiveIndex((i) => (i - 1 + rooms.length) % rooms.length);

  const handleScroll = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-warm-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Accommodation</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Our Rooms
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Choose from our range of comfortable rooms designed for every type of traveller.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <div
              key={room.name}
              className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-brand-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-brand-700">
                  {room.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{room.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {room.features.map((f) => (
                    <span key={f} className="inline-flex items-center gap-1 text-xs bg-warm-50 text-gray-600 px-2.5 py-1 rounded-md border border-warm-100">
                      <Check size={12} className="text-brand-500" />
                      {f}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => handleScroll('#booking')}
                  className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold transition-colors"
                >
                  Check Availability
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden">
          <div className="relative">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="relative h-56">
                <img
                  src={rooms[activeIndex].image}
                  alt={rooms[activeIndex].name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-brand-700">
                  {rooms[activeIndex].price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">{rooms[activeIndex].name}</h3>
                <p className="text-gray-500 text-sm mb-4">{rooms[activeIndex].description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {rooms[activeIndex].features.map((f) => (
                    <span key={f} className="inline-flex items-center gap-1 text-xs bg-warm-50 text-gray-600 px-2.5 py-1 rounded-md border border-warm-100">
                      <Check size={12} className="text-brand-500" />
                      {f}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => handleScroll('#booking')}
                  className="w-full py-3 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-semibold transition-colors"
                >
                  Check Availability
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={prev} className="p-2.5 rounded-full bg-white shadow-sm border border-gray-100 text-gray-600 hover:bg-gray-50">
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {rooms.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${i === activeIndex ? 'bg-brand-600' : 'bg-gray-300'}`}
                  />
                ))}
              </div>
              <button onClick={next} className="p-2.5 rounded-full bg-white shadow-sm border border-gray-100 text-gray-600 hover:bg-gray-50">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
