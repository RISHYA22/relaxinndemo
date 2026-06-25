import { useScrollReveal } from '../hooks/useScrollReveal';
import { Phone, MapPin, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Contact Us
          </h2>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            We are here to help. Reach out to us for bookings, enquiries, or any assistance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: MapPin,
              title: 'Address',
              content: 'Raviwar Peth Rd, Powai Naka, Satara, Maharashtra 415001',
              action: null,
            },
            {
              icon: Phone,
              title: 'Phone',
              content: '094042 81251',
              action: { label: 'Call Now', href: 'tel:09404281251', style: 'primary' },
            },
            {
              icon: MessageCircle,
              title: 'WhatsApp',
              content: 'Chat with us on WhatsApp',
              action: { label: 'WhatsApp', href: 'https://wa.me/919404281251', style: 'secondary' },
            },
            {
              icon: Clock,
              title: 'Hours',
              content: '24/7 Front Desk Available',
              action: null,
            },
          ].map((item, i) => (
            <div
              key={item.title}
              className={`p-6 rounded-2xl bg-warm-50 border border-warm-100 hover:border-brand-200 transition-all duration-300 text-center ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-brand-50 flex items-center justify-center">
                <item.icon size={26} className="text-brand-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{item.content}</p>
              {item.action && (
                <a
                  href={item.action.href}
                  target={item.action.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                    item.action.style === 'primary'
                      ? 'bg-brand-600 text-white hover:bg-brand-700'
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {item.action.label}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
