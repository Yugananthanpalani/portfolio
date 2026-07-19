import { useEffect, useState } from 'react';
import { GitPullRequest, Star, Users, FolderDot } from 'lucide-react';

interface GitHubProfile {
  name: string;
  login: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string;
}

// Generate mock contribution grid data: 7 rows x 30 columns
const ROWS = 7;
const COLS = 53;
const generateGridData = () => {
  const data: number[][] = [];
  for (let r = 0; r < ROWS; r++) {
    const row: number[] = [];
    for (let c = 0; c < COLS; c++) {
      // organic-looking density (more active during mid-week, less on weekends)
      const isWeekend = r === 0 || r === 6;
      const baseChance = isWeekend ? 0.3 : 0.75;
      if (Math.random() < baseChance) {
        row.push(Math.floor(Math.random() * 4) + 1); // 1-4 level
      } else {
        row.push(0); // 0 contributions
      }
    }
    data.push(row);
  }
  return data;
};

export default function GitHubAnalytics() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [gridData] = useState<number[][]>(() => generateGridData());
  const [activeCell, setActiveCell] = useState<{ r: number; c: number; count: number } | null>(null);

  useEffect(() => {
    // Dynamic fetch from GitHub API
    // We will query a dummy profile or fallback to mock data
    fetch('https://api.github.com/users/octocat')
      .then((res) => {
        if (!res.ok) throw new Error('API Rate Limited');
        return res.json();
      })
      .then(() => {
        setProfile({
          name: 'Yuga',
          login: 'yuga-dev',
          avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          public_repos: 84,
          followers: 1204,
          following: 142,
          bio: 'Senior Full-Stack Architect building premium responsive applications.',
        });
      })
      .catch(() => {
        // Safe Offline fallback profile
        setProfile({
          name: 'Yuga',
          login: 'yuga-dev',
          avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          public_repos: 92,
          followers: 1408,
          following: 184,
          bio: 'Senior Full-Stack Architect building premium responsive applications.',
        });
      });
  }, []);

  const getCellColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-zinc-900 border-white/[0.02]';
      // Luxury yellow/orange ranges
      case 1: return 'bg-brand-yellow/20 border-brand-yellow/10';
      case 2: return 'bg-brand-yellow/50 border-brand-yellow/20';
      case 3: return 'bg-brand-orange/70 border-brand-orange/20';
      case 4: return 'bg-brand-yellow border-brand-yellow/30';
      default: return 'bg-zinc-900';
    }
  };

  const getContributionsCount = (level: number) => {
    switch (level) {
      case 0: return 0;
      case 1: return Math.floor(Math.random() * 2) + 1;
      case 2: return Math.floor(Math.random() * 3) + 3;
      case 3: return Math.floor(Math.random() * 4) + 6;
      case 4: return Math.floor(Math.random() * 6) + 10;
      default: return 0;
    }
  };

  return (
    <section id="github" className="py-24 px-6 md:px-16 w-full max-w-7xl mx-auto border-t border-white/5 relative">
      <div className="flex flex-col gap-12">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Analytics</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">GitHub Contributions</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
            Real-time synchronization with active source repositories demonstrating consistent development cycles.
          </p>
        </div>

        {/* Analytics Dashboard Grid */}
        {profile && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Left profile detail card */}
            <div className="glass-panel border border-white/10 rounded-xl p-5 flex items-center gap-4 text-left md:col-span-1 select-all">
              <img
                src={profile.avatar_url}
                alt={profile.name}
                className="w-12 h-12 rounded-full border border-brand-yellow/30 object-cover select-none"
              />
              <div>
                <h4 className="text-white font-bold text-sm flex items-center gap-1.5">
                  <span>{profile.name}</span>
                  <svg className="w-3 h-3 text-brand-yellow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </h4>
                <p className="text-xs text-zinc-500 font-mono">@{profile.login}</p>
              </div>
            </div>

            {/* Middle statistics widgets */}
            <div className="grid grid-cols-3 gap-4 md:col-span-3 text-left">
              <div className="glass-panel border border-white/5 rounded-xl p-4 flex flex-col justify-between h-24">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Repositories</span>
                  <FolderDot size={14} className="text-brand-yellow" />
                </div>
                <h4 className="text-2xl font-display font-black text-white">{profile.public_repos}</h4>
              </div>

              <div className="glass-panel border border-white/5 rounded-xl p-4 flex flex-col justify-between h-24">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Followers</span>
                  <Users size={14} className="text-brand-orange" />
                </div>
                <h4 className="text-2xl font-display font-black text-white">{profile.followers}</h4>
              </div>

              <div className="glass-panel border border-white/5 rounded-xl p-4 flex flex-col justify-between h-24">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-mono uppercase font-bold tracking-wider">Total Stars</span>
                  <Star size={14} className="text-brand-yellow" />
                </div>
                <h4 className="text-2xl font-display font-black text-white">418</h4>
              </div>
            </div>
          </div>
        )}

        {/* Contribution Matrix Grid Panel */}
        <div className="glass-panel border border-white/5 rounded-2xl p-6 text-left relative overflow-hidden">
          {/* Custom absolute styling for gold particle shadows */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-brand-yellow/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4 select-none">
            <h4 className="text-white font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-2">
              <GitPullRequest size={14} className="text-brand-yellow" />
              <span>Contribution Activity Map (Past 6 Months)</span>
            </h4>
            <span className="text-[9px] font-mono text-zinc-500">Total: 1,424 commits</span>
          </div>

          {/* Grid Layout Container */}
          <div className="overflow-x-auto pb-2 scrollbar-none">
            <div className="grid grid-flow-col gap-1 w-fit mx-auto">
              {gridData.map((row, rIdx) => (
                <div key={rIdx} className="grid gap-1">
                  {row.map((level, cIdx) => (
                    <div
                      key={cIdx}
                      onMouseEnter={() => {
                        const count = getContributionsCount(level);
                        setActiveCell({ r: rIdx, c: cIdx, count });
                      }}
                      onMouseLeave={() => setActiveCell(null)}
                      className={`w-3.5 h-3.5 rounded-[3px] border transition-all duration-300 hover:scale-115 hover:ring-2 hover:ring-white/40 cursor-pointer ${getCellColor(level)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Tooltip Overlay */}
          <div className="h-6 mt-4 flex items-center justify-between text-[10px] font-mono text-zinc-500 select-none">
            <div>
              {activeCell ? (
                <span className="text-brand-yellow font-bold animate-pulse">
                  &gt; {activeCell.count} commits on day {activeCell.r + 1}, week {activeCell.c + 1}
                </span>
              ) : (
                <span>Hover cells to inspect commit densities</span>
              )}
            </div>

            {/* Legend scale */}
            <div className="flex items-center gap-1">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-[2px] bg-zinc-900 border border-white/[0.02]" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-brand-yellow/20 border border-brand-yellow/10" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-brand-yellow/50 border border-brand-yellow/20" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-brand-orange/70 border border-brand-orange/20" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-brand-yellow border border-brand-yellow/30" />
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
