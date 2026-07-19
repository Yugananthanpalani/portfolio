import { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, Music } from 'lucide-react';

interface Track {
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
}

const TRACKS: Track[] = [
  {
    title: 'Resonance',
    artist: 'HOME',
    album: 'Odyssey',
    duration: '3:32',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
  },
  {
    title: 'Nightcall',
    artist: 'Kavinsky',
    album: 'Outrun',
    duration: '4:18',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=150&q=80',
  },
  {
    title: 'Midnight City',
    artist: 'M83',
    album: 'Hurry Up, We\'re Dreaming',
    duration: '4:03',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=150&q=80',
  },
  {
    title: 'After Hours',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: '6:01',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=150&q=80',
  },
];

export default function SpotifyWidget() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(35); // simulated percent progress
  const currentTrack = TRACKS[trackIndex];

  // Animate progress and sound bars
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // auto skip
          setTrackIndex((idx) => (idx + 1) % TRACKS.length);
          return 0;
        }
        return prev + 0.4;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, trackIndex]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <div className="glass-panel rounded-xl p-4 flex items-center gap-4 w-full max-w-xs border border-white/5 relative overflow-hidden group shadow-lg">
      {/* Background glow when playing */}
      <div 
        className={`absolute inset-0 bg-brand-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none -z-10`} 
      />

      {/* Album Cover */}
      <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 group/cover">
        <img 
          src={currentTrack.cover} 
          alt={currentTrack.title} 
          className="w-full h-full object-cover select-none"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/cover:opacity-100 transition-opacity">
          <Music size={16} className="text-white animate-pulse" />
        </div>
      </div>

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold text-brand-yellow tracking-wider select-none">
            {isPlaying ? 'Now Playing' : 'Paused'}
          </span>
          {isPlaying && (
            <div className="flex gap-[2px] items-end h-2.5 w-3 mb-0.5">
              <span className="w-[1.5px] bg-brand-yellow animate-bounce h-1.5" style={{ animationDelay: '0.1s', animationDuration: '0.8s' }} />
              <span className="w-[1.5px] bg-brand-orange animate-bounce h-2.5" style={{ animationDelay: '0.3s', animationDuration: '0.6s' }} />
              <span className="w-[1.5px] bg-brand-yellow animate-bounce h-2" style={{ animationDelay: '0.5s', animationDuration: '0.7s' }} />
            </div>
          )}
        </div>
        
        <h4 className="text-xs font-semibold text-white truncate mt-0.5 select-all">
          {currentTrack.title}
        </h4>
        <p className="text-[10px] text-zinc-400 truncate">
          {currentTrack.artist} • {currentTrack.album}
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-zinc-800 h-[2px] rounded-full mt-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-brand-yellow to-brand-orange h-full rounded-full transition-all duration-1000 ease-linear" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handlePlayPause}
          className="w-7 h-7 rounded-full bg-white/5 border border-white/10 hover:border-brand-yellow hover:bg-brand-yellow/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" className="ml-0.5" />}
        </button>
        <button
          onClick={handleNext}
          className="w-7 h-7 rounded-full bg-white/5 border border-white/10 hover:border-brand-orange hover:bg-brand-orange/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <SkipForward size={12} fill="currentColor" />
        </button>
      </div>
    </div>
  );
}
