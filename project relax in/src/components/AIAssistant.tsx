import { useState, useRef, useEffect } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Bot, Send, User, Sparkles } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

const faqResponses: Record<string, string> = {
  'rooms available': 'Yes, we have Standard, Deluxe, and Family rooms available. Please fill out the booking form or call us at 094042 81251 for real-time availability.',
  'check-in': 'Our standard check-in time is 12:00 PM and check-out is 11:00 AM. Early check-in may be available on request.',
  'bus stand': 'Satara Bus Stand is just 500 meters from Hotel Relax Inn, about a 5-minute walk.',
  'amenities': 'We offer Free Wi-Fi, 24/7 Front Desk, Daily Housekeeping, Private Bathrooms, Wake-up Service, and Contactless Check-in.',
  'wifi': 'Yes, we provide complimentary high-speed Wi-Fi in all rooms and common areas.',
  'parking': 'Parking assistance is available near the hotel. Please contact the front desk for arrangements.',
  'price': 'Our room rates start from ₹599 for Standard rooms, ₹799 for Deluxe, and ₹1,199 for Family rooms.',
  'restaurant': 'We can recommend excellent local eateries nearby. Our staff will be happy to guide you.',
  'cancel': 'Cancellation policies vary by booking. Please contact us directly at 094042 81251 for details.',
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const key of Object.keys(faqResponses)) {
    if (lower.includes(key)) return faqResponses[key];
  }
  if (lower.includes('hello') || lower.includes('hi')) {
    return 'Hello! Welcome to Hotel Relax Inn. How can I assist you with your stay in Satara today?';
  }
  if (lower.includes('thank')) {
    return 'You are welcome! Feel free to ask if you need anything else.';
  }
  if (lower.includes('location') || lower.includes('address')) {
    return 'We are located at Raviwar Peth Rd, Powai Naka, Satara, Maharashtra 415001, India.';
  }
  if (lower.includes('phone') || lower.includes('contact') || lower.includes('call')) {
    return 'You can reach us at 094042 81251. We are available 24/7.';
  }
  return 'I am not sure about that. For the most accurate information, please call us at 094042 81251 or fill out the booking form.';
}

const exampleQuestions = [
  'Do you have rooms available?',
  'What time is check-in?',
  'How far is the bus stand?',
  'What amenities are available?',
];

export default function AIAssistant() {
  const { ref, isVisible } = useScrollReveal();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Hi there! I am your Hotel Relax Inn assistant. Ask me anything about your stay.' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: 'user', text };
    const botMsg: Message = { role: 'assistant', text: getResponse(text) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section className="py-20 lg:py-28 bg-warm-50">
      <div ref={ref} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-brand-600 font-semibold text-sm uppercase tracking-wider">Support</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3">
            Ask our AI Assistant
          </h2>
          <p className="text-gray-600 mt-4 text-lg">
            Get instant answers about your stay at Hotel Relax Inn.
          </p>
        </div>

        <div className={`bg-white rounded-3xl shadow-lg border border-warm-100 overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Header */}
          <div className="bg-brand-600 px-6 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">Relax Inn Assistant</h3>
              <p className="text-brand-200 text-xs">Online now</p>
            </div>
            <div className="ml-auto flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-brand-200 text-xs">Active</span>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="h-80 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-brand-100' : 'bg-brand-600'
                }`}>
                  {msg.role === 'user' ? (
                    <User size={14} className="text-brand-700" />
                  ) : (
                    <Sparkles size={14} className="text-white" />
                  )}
                </div>
                <div className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-brand-600 text-white rounded-br-md'
                    : 'bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-md'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Example Questions */}
          {messages.length === 1 && (
            <div className="px-6 pb-2">
              <p className="text-xs text-gray-400 mb-2">Try asking:</p>
              <div className="flex flex-wrap gap-2">
                {exampleQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-xs bg-white border border-warm-200 text-gray-600 px-3 py-1.5 rounded-full hover:bg-brand-50 hover:border-brand-200 hover:text-brand-700 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-gray-100 bg-white">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-sm text-gray-900"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="px-5 py-3 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 text-white rounded-xl transition-colors flex items-center gap-2"
              >
                <Send size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
