import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Radio } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [newsEmail, setNewsEmail] = useState('');
  const [visitorCount, setVisitorCount] = useState(1824);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Initialize and increment visitor count
  useEffect(() => {
    try {
      const stored = localStorage.getItem('yuga_visitor_count');
      if (stored) {
        const count = parseInt(stored, 10);
        const next = count + 1;
        setVisitorCount(next);
        localStorage.setItem('yuga_visitor_count', next.toString());
      } else {
        localStorage.setItem('yuga_visitor_count', '1824');
        setVisitorCount(1824);
      }
    } catch {
      setVisitorCount(1824);
    }
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setContactSuccess(true);
      
      // Celebrate with premium gold/orange confetti splash
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#facc15', '#f97316', '#ffffff'],
      });

      // Reset form
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setContactSuccess(false), 5000);
    }, 1500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;

    setNewsletterSuccess(true);
    
    // Confetti splash for newsletter
    confetti({
      particleCount: 80,
      spread: 50,
      origin: { y: 0.8 },
      colors: ['#facc15', '#f97316'],
    });

    setNewsEmail('');
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-16 w-full max-w-none border-t border-white/5 relative">
      {/* Background glow spot */}
      <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-brand-orange/5 blur-3xl pointer-events-none -z-10" />

      <div className="flex flex-col gap-12">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Enquiries</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">Start a Conversation</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
            Have a project in mind, seeking an architecture consult, or want to discuss a staff engineer opening? Get in touch.
          </p>
        </div>

        {/* Contact panel grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-left">
          
          {/* Contact Form: Col 3 */}
          <div className="glass-panel border border-white/10 rounded-2xl p-6 md:col-span-3">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-[10px] font-mono uppercase text-zinc-400 font-bold select-none">Name</label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="w-full bg-zinc-950 border border-white/5 focus:border-brand-yellow outline-none rounded-lg px-4 py-2.5 text-xs text-white transition-colors"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-[10px] font-mono uppercase text-zinc-400 font-bold select-none">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="w-full bg-zinc-950 border border-white/5 focus:border-brand-yellow outline-none rounded-lg px-4 py-2.5 text-xs text-white transition-colors"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-[10px] font-mono uppercase text-zinc-400 font-bold select-none">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-zinc-950 border border-white/5 focus:border-brand-yellow outline-none rounded-lg px-4 py-2.5 text-xs text-white transition-colors resize-none"
                  placeholder="Describe your project, team, or request..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-lg bg-brand-yellow hover:bg-yellow-500 text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer interactive-item"
              >
                {isSubmitting ? (
                  <span>Transmitting...</span>
                ) : (
                  <>
                    <Send size={12} fill="currentColor" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {contactSuccess && (
                <motion.p
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs text-green-500 font-mono font-medium text-center"
                >
                  ✔ Message transmitted successfully. Confetti fired!
                </motion.p>
              )}
            </form>
          </div>

          {/* Widgets & Counters: Col 2 */}
          <div className="flex flex-col gap-6 md:col-span-2">
            {/* Visitor Counter Widget */}
            <div className="glass-panel border border-white/5 rounded-2xl p-6 flex flex-col justify-between h-40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow/5 rounded-full blur-xl pointer-events-none" />
              
              <div className="flex justify-between items-center text-zinc-500 select-none">
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Visitor Ledger Counter</span>
                <Radio size={14} className="text-brand-orange animate-pulse" />
              </div>

              <div className="my-auto">
                {/* Micro numerical layout */}
                <div className="flex gap-1.5 select-all">
                  {visitorCount.toString().split('').map((char, index) => (
                    <span
                      key={index}
                      className="w-8 h-10 rounded bg-zinc-950 border border-white/10 flex items-center justify-center font-mono text-lg font-bold text-brand-yellow shadow-inner"
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-[9px] font-mono text-zinc-500 uppercase select-none">
                • Synchronized to local system cookies
              </p>
            </div>

            {/* Newsletter Subscription Widget */}
            <div className="glass-panel border border-white/5 rounded-2xl p-6 flex flex-col justify-between h-44">
              <div className="space-y-1">
                <h4 className="text-white font-bold text-xs flex items-center gap-1.5">
                  <Mail size={12} className="text-brand-yellow animate-bounce" />
                  <span>Subscribe to newsletter</span>
                </h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light">
                  Receive a monthly digest about system scale strategies and React tricks.
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    placeholder="dev@domain.com"
                    className="flex-1 bg-zinc-950 border border-white/5 focus:border-brand-yellow outline-none rounded-lg px-3 py-1.5 text-xs text-white"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="px-4 rounded-lg bg-zinc-900 border border-white/10 hover:border-brand-yellow text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </div>

                {newsletterSuccess && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[9px] text-green-500 font-mono font-medium"
                  >
                    ✔ Confirmed. Welcome to the digest!
                  </motion.p>
                )}
              </form>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
