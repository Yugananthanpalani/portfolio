import { useState } from 'react';
import { ArrowLeft, RefreshCw, Terminal as TerminalIcon, AlertTriangle } from 'lucide-react';

interface NotFoundProps {
  onBackToHome: () => void;
}

export default function NotFound({ onBackToHome }: NotFoundProps) {
  const [fixed, setFixed] = useState(false);
  const [typedCode, setTypedCode] = useState('const user = null;\nconsole.log(user.name);');
  const [errorMsg, setErrorMsg] = useState("TypeError: Cannot read properties of null (reading 'name')");

  const runFix = () => {
    // Check if user has updated the code to something safe
    if (typedCode.includes('user?') || typedCode.includes('user &&') || typedCode.includes('user = {')) {
      setFixed(true);
      setErrorMsg('✔ Code compiled successfully. Route unlocked!');
    } else {
      setErrorMsg("TypeError: Cannot read properties of null (reading 'name') - Hint: Use optional chaining (?.) or declare a user object.");
    }
  };

  return (
    <div className="min-h-screen bg-brand-black flex flex-col justify-center items-center p-6 text-mono select-none">
      {/* Glow backing */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-lg text-center space-y-8 relative">
        {/* Error icon badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-red-500 text-xs font-semibold animate-pulse">
          <AlertTriangle size={14} />
          <span>STATUS: 404 COMPILER ERROR</span>
        </div>

        {/* Glitch heading */}
        <div>
          <h1 className="text-8xl md:text-9xl font-display font-black text-white leading-none tracking-tighter text-gradient-orange select-text">
            404
          </h1>
          <p className="text-zinc-400 text-sm mt-3 uppercase tracking-widest font-bold">
            The requested compile route does not exist
          </p>
        </div>

        {/* Interactive mock code block */}
        <div className="glass-panel border border-white/10 rounded-xl overflow-hidden shadow-2xl text-left bg-zinc-950/90">
          <div className="px-4 py-2 border-b border-white/5 flex items-center justify-between text-xs text-zinc-500 font-semibold select-none">
            <span>route-resolver.ts</span>
            <TerminalIcon size={12} className="text-brand-yellow" />
          </div>
          
          <div className="p-4 space-y-4">
            <p className="text-zinc-500 text-xs">// FIX THE COMPILER BUG TO RESTORE PORTFOLIO STACK</p>
            
            <textarea
              className="w-full bg-zinc-900 border border-white/5 focus:border-brand-yellow outline-none rounded-lg p-3 text-xs font-mono text-white resize-none h-20"
              value={typedCode}
              onChange={(e) => setTypedCode(e.target.value)}
              spellCheck={false}
            />

            <div className={`p-3 rounded-lg border text-xs leading-relaxed ${fixed ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
              {errorMsg}
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={runFix}
                className="px-4 py-2 bg-zinc-900 border border-white/10 hover:border-brand-yellow text-zinc-300 hover:text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer interactive-item"
              >
                <RefreshCw size={12} />
                <span>Test Code</span>
              </button>
              
              <button
                onClick={onBackToHome}
                disabled={!fixed}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer interactive-item ${
                  fixed 
                    ? 'bg-gradient-to-r from-brand-yellow to-brand-orange text-black shadow-lg shadow-brand-yellow/15 hover:scale-[1.02]' 
                    : 'bg-zinc-800 text-zinc-500 border border-white/5 cursor-not-allowed'
                }`}
              >
                <ArrowLeft size={12} />
                <span>Return Home</span>
              </button>
            </div>
          </div>
        </div>

        {/* Back to home direct links */}
        <p className="text-zinc-500 text-xs">
          Stuck? You can override this error and{' '}
          <button 
            onClick={onBackToHome} 
            className="text-brand-yellow underline hover:text-brand-orange transition-colors cursor-pointer interactive-item"
          >
            return home directly
          </button>
          .
        </p>

      </div>
    </div>
  );
}
