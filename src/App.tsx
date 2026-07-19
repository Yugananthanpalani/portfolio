import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal as TerminalIcon, FileText, ShieldAlert } from 'lucide-react';

// Core Widgets & Layout
import LoadingScreen from './components/loading-screen';
import BackgroundGlow from './components/background-glow';
import CommandPalette from './components/command-palette';
import Terminal from './components/terminal';
import NotFound from './components/not-found';

// Portfolio Sections
import Hero from './components/sections/hero';
import About from './components/sections/about';
import Skills from './components/sections/skills';
import Projects from './components/sections/projects';
import Testimonials from './components/sections/testimonials';
import Contact from './components/sections/contact';
import Footer from './components/sections/footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [is404, setIs404] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  
  const terminalRef = useRef<HTMLDivElement | null>(null);

  const sections = ['hero', 'about', 'skills', 'projects', 'testimonials', 'contact'];

  // Scroll spy to highlight active nav link
  useEffect(() => {
    if (isLoading || is404) return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLoading, is404]);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTerminalSection = () => {
    const el = document.getElementById('terminal-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  if (is404) {
    return <NotFound onBackToHome={() => setIs404(false)} />;
  }

  return (
    <div className="min-h-screen text-zinc-100 flex flex-col relative select-none">
      {/* Background visual components */}
      <BackgroundGlow />
      <CommandPalette />

      {/* Sticky Floating Pill Header Navbar (Light Glass Theme) */}
      <header className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-5xl z-40 bg-white/80 backdrop-blur-md border border-zinc-200 shadow-lg transition-all duration-300 select-none ${
        isMobileMenuOpen ? 'rounded-2xl' : 'rounded-full'
      }`}>
        <nav className="w-full px-6 h-14 flex items-center justify-between">
          {/* Logo brand */}
          <div 
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 cursor-pointer interactive-item"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-brand-yellow glow-yellow" />
            <span className="font-display font-black text-zinc-900 text-sm tracking-tight hover:text-brand-orange transition-colors uppercase">
              YUGANANTHAN PALANI
            </span>
            <span className="text-[10px] text-zinc-400 font-mono select-none">/v6</span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6 text-[13px] tracking-normal font-sans font-medium">
            {['about', 'skills', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`transition-colors cursor-pointer hover:text-zinc-950 capitalize ${
                  activeSection === item ? 'text-brand-yellow font-semibold' : 'text-zinc-500'
                }`}
              >
                {item}
              </button>
            ))}

            <span className="w-[1px] h-4 bg-zinc-200" />

            {/* Test 404 Trigger link */}
            <button
              onClick={() => setIs404(true)}
              className="text-red-500/80 hover:text-red-600 flex items-center gap-1.5 transition-colors cursor-pointer interactive-item"
              title="Test custom 404 experience"
            >
              <ShieldAlert size={12} />
              <span>Simulate 404</span>
            </button>

            {/* Action buttons */}
            <button
              onClick={toggleTerminalSection}
              className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 hover:border-brand-yellow flex items-center justify-center text-zinc-500 hover:text-brand-yellow transition-colors cursor-pointer interactive-item"
              title="Open console"
            >
              <TerminalIcon size={14} />
            </button>
            <a
              href="https://ik.imagekit.io/ul4fxruo1/Yugananthan_Resume_SDE.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded bg-brand-yellow hover:bg-yellow-500 text-black font-bold flex items-center gap-1 hover:scale-[1.02] active:scale-[0.98] transition-transform"
              title="Download modern PDF resume CV"
            >
              <FileText size={12} />
              <span>CV</span>
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={() => setIs404(true)}
              className="text-red-500/80 hover:text-red-600 p-2 cursor-pointer"
              title="Trigger 404 test page"
            >
              <ShieldAlert size={16} />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-zinc-500 hover:text-zinc-900 p-2 cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile menu navigation drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-zinc-100 bg-white pb-4 pt-3 overflow-hidden text-left"
            >
              <div className="flex flex-col gap-4 text-sm font-sans font-medium capitalize text-zinc-500">
                {['about', 'skills', 'projects', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="py-1 text-left cursor-pointer text-zinc-500 hover:text-zinc-900 transition-colors"
                  >
                    {item}
                  </button>
                ))}
                
                <div className="h-[1px] bg-zinc-100 my-2" />

                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleTerminalSection}
                    className="flex-1 py-2 bg-zinc-50 border border-zinc-200 rounded text-center flex items-center justify-center gap-1.5 hover:border-brand-yellow text-zinc-500 hover:text-zinc-900 transition-all"
                  >
                    <TerminalIcon size={12} />
                    <span>Launch Terminal</span>
                  </button>
                  <a
                    href="https://ik.imagekit.io/ul4fxruo1/Yugananthan_Resume_SDE.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-brand-yellow hover:bg-yellow-500 text-black font-bold rounded text-center"
                  >
                    Download Resume CV
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Layout Sections */}
      <main className="flex-1 flex flex-col items-center">
        {/* Hero Landing */}
        <Hero onTerminalToggle={toggleTerminalSection} />

        {/* Dynamic profile about */}
        <About />



        {/* Core Capabilities */}
        <Skills />

        {/* Project Case Studies */}
        <Projects />



        {/* Inline interactive zsh command shell section */}
        <section 
          id="terminal-section" 
          ref={terminalRef}
          className="py-24 px-6 md:px-16 w-full max-w-none border-t border-white/5 relative"
        >
          <div className="flex flex-col items-center gap-10">
            <div className="text-center space-y-3">
              <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Interactive Sandbox</span>
              <h2 className="text-3xl md:text-5xl font-display font-black text-white">Developer Command Shell</h2>
              <p className="text-zinc-400 text-xs max-w-md mx-auto font-light leading-relaxed">
                Type standard terminal query tags (such as `help`, `whoami`, or `skills`) to run dynamic output logs directly.
              </p>
            </div>

            {/* Interactive Terminal Widget */}
            <Terminal />
          </div>
        </section>

        {/* Testimonials Quote lists */}
        <Testimonials />



        {/* Contact form & Newsletter details */}
        <Contact />
      </main>

      {/* Footer Credentials */}
      <Footer />
    </div>
  );
}
