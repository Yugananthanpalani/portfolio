import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight, Terminal as TerminalIcon } from 'lucide-react';
import SpotifyWidget from '../spotify-widget';

interface HeroProps {
  onTerminalToggle: () => void;
}

export default function Hero({ onTerminalToggle }: HeroProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen w-full flex flex-col justify-center items-center px-6 md:px-16 pt-24 relative overflow-hidden"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12"
      >
        {/* Text Details */}
        <div className="flex-1 text-left space-y-6">
          {/* Name & Role badge */}
          <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider">
            <span className="text-zinc-900">Yugananthan Palani</span>
            <span className="text-zinc-400">/</span>
            <span className="text-brand-yellow">~/software-engineer</span>
          </div>

          {/* Availability Beacon */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/20 text-xs font-medium text-brand-yellow"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-yellow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-yellow"></span>
            </span>
            <span>Available for remote contracts & staff roles</span>
          </motion.div>

          {/* Main Title Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl font-display font-black tracking-tight leading-[1.05]"
          >
            <span className="text-white">Design secure systems.</span><br />
            <span className="text-gradient-premium">Create immersive experiences.</span>
          </motion.h1>

          {/* Brief Bio */}
          <motion.p 
            variants={itemVariants}
            className="text-zinc-400 text-sm md:text-base max-w-xl font-light leading-relaxed"
          >
            Hi, I'm Yugananthan Palani. A full-stack software engineer and mobile developer specialized in building intelligent web platforms, AI-powered applications, and secure peer-to-peer mobile architectures. I code at the intersection of robust backend systems, on-device AI inference, and seamless offline-first experiences.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-brand-yellow hover:bg-yellow-500 text-black font-semibold text-sm flex items-center gap-2 shadow-lg shadow-brand-yellow/15 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} />
            </a>
            
            <button
              onClick={onTerminalToggle}
              className="px-6 py-3 rounded-lg bg-zinc-900 border border-white/10 hover:border-brand-yellow text-zinc-300 hover:text-white font-medium text-sm flex items-center gap-2 hover:bg-zinc-800 transition-all cursor-pointer"
            >
              <TerminalIcon size={16} className="text-brand-yellow" />
              <span>Launch Shell</span>
            </button>
          </motion.div>

          {/* Spotify Widget integration */}
          <motion.div variants={itemVariants} className="pt-4">
            <SpotifyWidget />
          </motion.div>
        </div>

        {/* Visual Graphic Shield */}
        <motion.div
          variants={itemVariants}
          className="flex-1 relative w-full max-w-sm md:max-w-md aspect-square flex items-center justify-center"
        >
          {/* Glowing rings */}
          <div className="absolute inset-0 rounded-full border border-white/5 animate-pulse-slow pointer-events-none" />
          <div 
            className="absolute inset-4 rounded-full border border-dashed border-white/5 animate-spin pointer-events-none" 
            style={{ animationDuration: '40s' }}
          />
          <div className="absolute inset-16 rounded-full bg-brand-yellow/5 blur-2xl pointer-events-none" />

          {/* Floating Full Size Image - Fully visible, no container box or text overrides on top */}
          <div className="relative w-72 md:w-80 h-auto flex items-center justify-center p-2">
            <img
              src="/yuga.png"
              alt="Yuga Profile"
              className="w-full h-auto rounded-3xl shadow-xl select-none hover:scale-[1.02] transition-transform duration-500 animate-float border border-zinc-200"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Down arrow indicator scroll trigger */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40 select-none animate-bounce">
        <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">Scroll</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-yellow">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  );
}
