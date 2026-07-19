import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'Initializing portfolio environment...',
  'Loading React 19 core trees...',
  'Connecting to developer profile...',
  'Injecting luxury yellow & orange gradients...',
  'Starting magnetic cursor interfaces...',
  'Compiling premium layout widgets...',
  'Hydrating experience timelines...',
  'Synchronizing GitHub contribution logs...',
  'Systems operational. Welcome, Guest User.',
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Dynamic progress increase
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDone(true), 600);
          return 100;
        }
        
        // Random organic-looking step increments
        const step = Math.floor(Math.random() * 8) + 2;
        return Math.min(100, prev + step);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Determine which logs to show based on progress
    const logsToShow = Math.floor((progress / 100) * BOOT_LOGS.length);
    setLogs(BOOT_LOGS.slice(0, Math.max(1, logsToShow)));
  }, [progress]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.6, ease: "easeOut" } }}
          className="fixed inset-0 bg-brand-black z-[100] flex flex-col justify-between p-8 md:p-16 select-none font-mono"
        >
          {/* Top Info Banner */}
          <div className="flex justify-between items-center text-xs text-zinc-500 border-b border-white/5 pb-4">
            <div>YUGA CORE SYSTEM v6.0.0</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
              SYSTEM ACTIVE
            </div>
          </div>

          {/* Center Visuals */}
          <div className="flex flex-col items-center justify-center my-auto">
            {/* Elegant glowing SVG logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-24 h-24 mb-8 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border border-brand-yellow/10 animate-ping" />
              <div className="absolute inset-0 rounded-full bg-brand-yellow/10 blur-xl opacity-80" />
              
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-brand-yellow glow-yellow">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </motion.div>

            {/* Large Progress Number */}
            <div className="text-6xl md:text-8xl font-display font-light text-gradient-premium tracking-tighter mb-4">
              {progress}%
            </div>

            {/* Progress Bar */}
            <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div 
                className="h-full bg-brand-yellow" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom Console Terminal Logs */}
          <div className="w-full max-w-2xl mx-auto h-40 overflow-y-auto text-left flex flex-col justify-end text-xs text-zinc-400 gap-1 opacity-70">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                <span className="text-brand-yellow select-none">&gt;</span>
                <span>{log}</span>
              </motion.div>
            ))}
            <div className="flex items-center gap-1">
              <span className="text-brand-orange select-none">&gt;</span>
              <span className="w-2 h-4 bg-brand-yellow animate-pulse" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
