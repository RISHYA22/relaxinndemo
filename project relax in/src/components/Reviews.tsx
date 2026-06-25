import { useScrollReveal } from '../hooks/useScrollReveal';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    text: 'Clean rooms and great location. The staff made sure we had everything we needed. Will definitely stay again.',
    author: 'Rahul M.',
    rating: 5,
  },
  {
    text: 'Staff was helpful and polite. The room was well-maintained and the location is perfect for exploring Satara.',
    author: 'Priya K.',
    rating: 5,
  },
  {
    text: 'Good value for money. Comfortable beds, clean bathroom, and friendly service. Highly recommended.',
    author: 'Amit S.',
    rating: 4,
  },
];

export default function Reviews() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Guest Reviews
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-2xl bg-warm-50 border border-warm-100 hover:border-brand-200 transition-all duration-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <Quote size={32} className="text-brand-200 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    size={18}
                    className={s < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 text-sm sm:text-base">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                  <span className="text-brand-700 font-bold text-sm">{review.author[0]}</span>
                </div>
                <span className="font-semibold text-gray-900 text-sm">{review.author}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
