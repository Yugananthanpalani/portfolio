import { Mail, ArrowUp, Globe } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 md:px-16 w-full max-w-none border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-zinc-500 text-xs font-mono select-none">
      
      {/* Copyright */}
      <div className="flex flex-col sm:items-start gap-1 text-center sm:text-left select-all">
        <p className="text-zinc-400 font-semibold">&copy; {new Date().getFullYear()} Yugananthan Palani. All rights reserved.</p>
      </div>

      {/* Social links & status */}
      <div className="flex flex-col items-center sm:items-end gap-3">
        {/* Status indicator */}
        <div className="flex items-center gap-2 text-[10px] text-zinc-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span>All systems operational</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Yugananthanpalani"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-brand-yellow transition-colors"
            title="GitHub profile"
          >
            <svg className="w-4 h-4 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://linkedin.com/in/yugananthan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-brand-yellow transition-colors"
            title="LinkedIn profile"
          >
            <svg className="w-4 h-4 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://hub.yugananthan.tech/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-brand-yellow transition-colors flex items-center justify-center"
            title="Hub Portal"
          >
            <Globe size={15} />
          </a>
          <a
            href="mailto:yugananthanpalani@gmail.com"
            className="text-zinc-500 hover:text-brand-yellow transition-colors"
            title="Send email"
          >
            <Mail size={16} />
          </a>
          
          {/* Back to top scroll button */}
          <span className="w-[1px] h-4 bg-white/10 mx-1" />
          <button
            onClick={scrollToTop}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer interactive-item"
            title="Scroll to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      
    </footer>
  );
}
