import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, ArrowRight, User, Briefcase, Mail, FileText, Sparkles, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  action: () => void;
  shortcut?: string[];
}

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#facc15', '#ffffff'],
    });
  };

  const items: PaletteItem[] = [
    {
      id: 'hero',
      title: 'Navigate to Hero',
      subtitle: 'Scroll to the top intro section',
      category: 'Navigation',
      icon: ArrowRight,
      action: () => scrollToSection('hero'),
    },
    {
      id: 'about',
      title: 'Navigate to About',
      subtitle: 'Read profile description and metrics',
      category: 'Navigation',
      icon: User,
      action: () => scrollToSection('about'),
    },
    {
      id: 'projects',
      title: 'Navigate to Featured Projects',
      subtitle: 'Explore architecture charts and case studies',
      category: 'Navigation',
      icon: Briefcase,
      action: () => scrollToSection('projects'),
    },
    {
      id: 'contact',
      title: 'Navigate to Contact',
      subtitle: 'Get in touch or subscribe to newsletter',
      category: 'Navigation',
      icon: Mail,
      action: () => scrollToSection('contact'),
    },
    {
      id: 'terminal',
      title: 'Launch Developer Terminal',
      subtitle: 'Quick scroll to interactive CLI shell',
      category: 'Interactive Tools',
      icon: Terminal,
      action: () => scrollToSection('terminal-section'),
    },
    {
      id: 'resume',
      title: 'Download Resume CV',
      subtitle: 'Download modern PDF portfolio copy',
      category: 'Resources',
      icon: FileText,
      action: () => {
        window.open('https://ik.imagekit.io/ul4fxruo1/Yugananthan_Resume_SDE.pdf', '_blank');
      },
    },
    {
      id: 'confetti',
      title: 'Trigger Celebratory Confetti',
      subtitle: 'Splash yellow and orange screen particles',
      category: 'Interactions',
      icon: Sparkles,
      action: triggerConfetti,
      shortcut: ['C'],
    },
  ];

  // Hotkey triggers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Set focus when open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setActiveIndex(0);
      setSearch('');
    }
  }, [isOpen]);

  const filteredItems = items.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[activeIndex]) {
        filteredItems[activeIndex].action();
        setIsOpen(false);
      }
    }
  };

  useEffect(() => {
    // Keep active item in view inside the scrolled list container
    const activeEl = listRef.current?.children[activeIndex] as HTMLElement;
    if (activeEl && listRef.current) {
      const parent = listRef.current;
      const parentRect = parent.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();

      if (elRect.bottom > parentRect.bottom) {
        parent.scrollTop += elRect.bottom - parentRect.bottom;
      } else if (elRect.top < parentRect.top) {
        parent.scrollTop -= parentRect.top - elRect.top;
      }
    }
  }, [activeIndex]);

  return (
    <>
      {/* Tiny launcher overlay hint */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white/90 border border-zinc-200 rounded-full px-4 py-2 text-xs font-mono text-zinc-500 hidden md:flex items-center gap-2 shadow-xl backdrop-blur-md pointer-events-auto whitespace-nowrap">
        <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
        <span>Press <kbd className="bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded text-zinc-800 font-bold font-mono">⌘K</kbd> / <kbd className="bg-zinc-100 border border-zinc-200 px-1.5 py-0.5 rounded text-zinc-800 font-bold font-mono">Ctrl+K</kbd> to open Command Center</span>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Main Palette Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-xl bg-zinc-950/95 border border-white/10 rounded-xl shadow-2xl overflow-hidden glass-panel"
            >
              {/* Search Bar Input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
                <Search size={18} className="text-zinc-500" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-zinc-900 placeholder-zinc-500 font-sans"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleKeyDown}
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-500 hover:text-zinc-300 p-1 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Items List */}
              <div
                ref={listRef}
                className="max-h-72 overflow-y-auto p-2 space-y-0.5 scrollbar-thin scrollbar-thumb-zinc-800"
              >
                {filteredItems.length > 0 ? (
                  filteredItems.map((item, idx) => {
                    const IconComponent = item.icon;
                    const isActive = idx === activeIndex;
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          item.action();
                          setIsOpen(false);
                        }}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-zinc-900 border border-brand-yellow/40 text-white'
                            : 'border border-transparent text-zinc-400 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-1.5 rounded-lg transition-colors ${
                              isActive ? 'bg-brand-yellow text-black' : 'bg-white/5 text-zinc-400'
                            }`}
                          >
                            <IconComponent size={16} />
                          </div>
                          <div className="text-left">
                            <p className="text-xs font-semibold text-white">{item.title}</p>
                            <p className="text-[10px] text-zinc-500 font-light mt-0.5">{item.subtitle}</p>
                          </div>
                        </div>

                        {/* Shortcuts or tag */}
                        <div className="flex items-center gap-1 font-mono text-[10px]">
                          {item.shortcut ? (
                            item.shortcut.map((key) => (
                              <kbd
                                key={key}
                                className="bg-zinc-800 border border-white/10 px-1.5 py-0.5 rounded text-zinc-400 uppercase"
                              >
                                {key}
                              </kbd>
                            ))
                          ) : (
                            <span className="text-[10px] text-zinc-600 bg-zinc-900 border border-white/5 px-2 py-0.5 rounded font-sans uppercase">
                              {item.category}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="py-8 text-center text-zinc-500 text-xs font-mono">
                    No results found for "{search}"
                  </div>
                )}
              </div>

              {/* Bottom Instructions Panel */}
              <div className="bg-zinc-950 py-2.5 px-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-zinc-500 select-none">
                <div className="flex gap-3">
                  <span>
                    <kbd className="bg-zinc-900 border border-white/10 px-1 rounded text-zinc-300">↑↓</kbd> Navigate
                  </span>
                  <span>
                    <kbd className="bg-zinc-900 border border-white/10 px-1.5 rounded text-zinc-300">Enter</kbd> Execute
                  </span>
                </div>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
