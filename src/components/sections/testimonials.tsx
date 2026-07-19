import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Jenkins',
    role: 'VP of Product Engineering',
    company: 'Stripe',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    quote: 'Yuga is a rare talent in software architecture. He designs interactive UI experiences that captivate users, and couples them with highly optimized, memory-safe backend frameworks. His optimizations for Stripe Checkout reduced latency across the board.',
  },
  {
    id: 'test-2',
    name: 'Marcus Chen',
    role: 'Staff Architect & Co-Founder',
    company: 'Apex Systems',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    quote: 'Our Lighthouse performance score was sitting at 45. Within three weeks of Yuga joining, he virtualized our data graphs, optimized lazy routes, and rebuilt our API interfaces. We reached a solid 100/100 and boosted client engagement.',
  },
  {
    id: 'test-3',
    name: 'Elena Rostova',
    role: 'Lead Developer Advocate',
    company: 'Vercel',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    quote: 'Unparalleled attention to detail, elegant code structure, and professional communication. Yugas template designs set a new benchmark for web speed and fluid Framer animations. A top 1% developer.',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-16 w-full max-w-none border-t border-white/5 relative">
      <div className="flex flex-col gap-12">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Feedback</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">Client Testimonials</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
            Endorsements from engineering leaders and product founders verifying capabilities and technical delivery standards.
          </p>
        </div>

        {/* Carousel slide box */}
        <div className="glass-panel border border-white/5 rounded-2xl p-8 md:p-12 relative text-left overflow-hidden min-h-[320px] flex flex-col justify-between">
          {/* Background glowing quote icon */}
          <div className="absolute top-6 right-6 text-zinc-900 pointer-events-none select-none">
            <Quote size={120} className="opacity-30" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 relative"
            >
              {/* Stars review rating */}
              <div className="flex items-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-brand-yellow fill-brand-yellow glow-yellow" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-white text-base md:text-lg font-light leading-relaxed select-all">
                "{current.quote}"
              </p>

              {/* Review Profile Details */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full border border-brand-yellow/30 object-cover select-none"
                />
                <div>
                  <h4 className="text-white font-bold text-sm select-all">{current.name}</h4>
                  <p className="text-xs text-zinc-400 font-medium">
                    {current.role} at <span className="text-brand-yellow">{current.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-white/5">
            <button
              onClick={handlePrev}
              className="w-9 h-9 rounded-full bg-zinc-950/60 border border-white/10 hover:border-brand-yellow flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer interactive-item"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="w-9 h-9 rounded-full bg-zinc-950/60 border border-white/10 hover:border-brand-orange flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer interactive-item"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
