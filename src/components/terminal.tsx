import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export default function Terminal() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'systeminfo',
      output: (
        <div className="text-zinc-400">
          <p className="text-brand-yellow font-semibold">YugaOS [Version 6.2.10]</p>
          <p>Logged in as: <span className="text-brand-orange">guest@yugaportfolio</span></p>
          <p>Type <span className="text-brand-yellow font-mono">'help'</span> for a list of available commands.</p>
        </div>
      ),
    },
  ]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let response: React.ReactNode;

    switch (trimmed) {
      case 'help':
        response = (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-zinc-300">
            <p><span className="text-brand-yellow font-bold">whoami</span> - Display professional profile summary</p>
            <p><span className="text-brand-yellow font-bold">skills</span> - Display programming stack and expertise</p>
            <p><span className="text-brand-yellow font-bold">projects</span> - View lists of premium projects</p>
            <p><span className="text-brand-yellow font-bold">stats</span> - View coding statistics (LeetCode, HackerRank)</p>
            <p><span className="text-brand-yellow font-bold">spotify</span> - View developer's soundtrack status</p>
            <p><span className="text-brand-yellow font-bold">resume</span> - Download curriculum vitae</p>
            <p><span className="text-brand-yellow font-bold">contact</span> - Show communication channels</p>
            <p><span className="text-brand-yellow font-bold">clear</span> - Clear terminal session output</p>
          </div>
        );
        break;
      case 'whoami':
        response = (
          <div className="space-y-2 text-zinc-300">
            <p className="text-lg font-bold text-gradient-premium">Yugananthan Palani | Software Engineer</p>
            <p className="italic">"Engineering complex, high-performance systems with creative frontend aesthetics."</p>
            <p>
              I build enterprise-scale React/Vite/Next.js frameworks coupled with high-speed microservices. Focused on fluid animations, atomic design patterns, and clean code architectures. Inspired by Apple, Vercel, and Linear.
            </p>
          </div>
        );
        break;
      case 'skills':
        response = (
          <div className="space-y-2 text-zinc-300">
            <p className="text-brand-orange font-semibold">Core Expertise:</p>
            <p>• <span className="text-brand-yellow">Languages:</span> TypeScript, JavaScript, Rust, Python, Go, HTML/CSS</p>
            <p>• <span className="text-brand-yellow">Frontend:</span> React 19, Vite, Next.js, Framer Motion, Tailwind v4, Redux</p>
            <p>• <span className="text-brand-yellow">Backend:</span> Node.js, Express, Fastify, GraphQL, NestJS, gRPC</p>
            <p>• <span className="text-brand-yellow">Cloud / Databases:</span> PostgreSQL, Redis, MongoDB, AWS, Docker, Kubernetes, Vercel</p>
          </div>
        );
        break;
      case 'projects':
        response = (
          <div className="space-y-1 text-zinc-300">
            <p className="text-brand-orange font-semibold">Featured Architectures:</p>
            <p>1. <span className="text-brand-yellow font-bold">NeoCore Dashboard</span> - Real-time system monitor with Framer Motion (100% Lighthouse rating)</p>
            <p>2. <span className="text-brand-yellow font-bold">Apex Ledger</span> - Decentralized high-frequency trading ledger in Rust & React</p>
            <p>3. <span className="text-brand-yellow font-bold">Synth UI</span> - Micro-interaction animation system package (Awwwards Creative nominee)</p>
            <p className="text-xs text-zinc-500 mt-2">Scroll down to view detailed project case studies in the Projects section.</p>
          </div>
        );
        break;
      case 'stats':
        response = (
          <div className="space-y-1 text-zinc-300">
            <p className="text-brand-orange font-semibold">Competitive Profiles:</p>
            <p>• <span className="text-brand-yellow">LeetCode:</span> Top 2.4% (Max Rating: 2150, 850+ Solved)</p>
            <p>• <span className="text-brand-yellow">HackerRank:</span> 6 Star Problem Solving & Gold Badge in Algorithms</p>
            <p>• <span className="text-brand-yellow">Codeforces:</span> Candidate Master (Max Rating: 1920)</p>
            <p>• <span className="text-brand-yellow">GitHub:</span> 1200+ Contributions this year (Top 1% active)</p>
          </div>
        );
        break;
      case 'spotify':
        response = (
          <div className="flex items-center gap-3 text-zinc-300">
            <div className="flex gap-[2px] items-end h-4 w-4">
              <span className="w-1 h-3 bg-brand-yellow animate-bounce" style={{ animationDelay: '0.1s' }} />
              <span className="w-1 h-4 bg-brand-orange animate-bounce" style={{ animationDelay: '0.3s' }} />
              <span className="w-1 h-2 bg-brand-yellow animate-bounce" style={{ animationDelay: '0.5s' }} />
            </div>
            <p>Now Listening: <span className="text-brand-yellow font-bold">Resonance</span> by <span className="text-brand-orange">HOME</span> (128 BPM | Synths & Chill)</p>
          </div>
        );
        break;
      case 'resume':
        window.open('https://ik.imagekit.io/ul4fxruo1/Yugananthan_Resume_SDE.pdf', '_blank');
        response = (
          <div className="text-zinc-300">
            <p className="text-green-600 font-semibold">✔ Resume compiled successfully.</p>
            <p>
              Opened resume in a new tab. If it did not open,{' '}
              <a
                href="https://ik.imagekit.io/ul4fxruo1/Yugananthan_Resume_SDE.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-yellow hover:underline font-bold"
              >
                click here to download PDF
              </a>.
            </p>
            <p>Current Status: Open to remote architecture contracts & senior staff positions.</p>
          </div>
        );
        break;
      case 'contact':
        response = (
          <div className="space-y-1 text-zinc-300">
            <p>• <span className="text-brand-yellow">Email:</span> yugananthanpalani@gmail.com</p>
            <p>• <span className="text-brand-yellow">GitHub:</span> github.com/Yugananthanpalani</p>
            <p>• <span className="text-brand-yellow">LinkedIn:</span> linkedin.com/in/yugananthan</p>
            <p>• <span className="text-brand-yellow">Hub:</span> hub.yugananthan.tech</p>
          </div>
        );
        break;
      case 'clear':
        setHistory([]);
        return;
      default:
        response = <p className="text-red-600">Command not found: "{cmd}". Type "help" to see available options.</p>;
        break;
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    }
  };

  return (
    <div
      onClick={focusInput}
      className="w-full max-w-3xl bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-2xl flex flex-col font-mono text-sm text-left select-text cursor-text"
    >
      {/* Top Header Bar */}
      <div className="flex justify-between items-center px-4 py-3 bg-zinc-100 border-b border-zinc-200 select-none pointer-events-none">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-500 font-semibold">
          <TerminalIcon size={12} className="text-brand-yellow" />
          <span>zsh - yuga@architect (node-v19.0)</span>
        </div>
        <div className="w-12" /> {/* spacer */}
      </div>

      {/* Terminal History / Shell Content */}
      <div
        ref={containerRef}
        className="p-6 h-80 overflow-y-auto space-y-4 bg-[#fafafa] scrollbar-thin flex-1 scrollbar-thumb-zinc-200"
      >
        {history.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2 text-zinc-500 font-semibold select-none">
              <span className="text-brand-yellow font-bold">~</span>
              <span className="text-brand-orange">guest@yuga:</span>
              <span className="text-zinc-800">{item.command}</span>
            </div>
            <div className="pl-4 font-light leading-relaxed text-zinc-700">{item.output}</div>
          </div>
        ))}
        
        {/* Active Command Input Line */}
        <div className="flex items-center gap-2 text-zinc-800">
          <span className="text-brand-yellow font-bold select-none">~</span>
          <span className="text-brand-orange select-none">guest@yuga:</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent outline-none border-none caret-brand-yellow text-zinc-800 py-0.5"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
