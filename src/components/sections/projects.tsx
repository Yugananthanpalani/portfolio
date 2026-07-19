import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, BookOpen, Clock, BarChart3, AlertCircle, Sparkles, X } from 'lucide-react';

interface CaseStudy {
  challenges: string;
  solutions: string;
  timeline: string;
  outcomes: string;
}

interface Project {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tags: string[];
  demoUrl: string;
  githubUrl: string;
  caseStudy: CaseStudy;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-webweave',
    title: 'Webweave',
    subtitle: 'Web Development Showcase Hub',
    image: 'https://ik.imagekit.io/ul4fxruo1/ww?updatedAt=1756017253643',
    tags: ['React', 'Vite', 'Firebase', 'Framer Motion'],
    demoUrl: 'https://w-weave.web.app',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Designing a modular portfolio engine displaying various client prototypes and components in an instantly loading UI context.',
      solutions: 'Implemented tree-shaked component bundles and leveraged smooth lazy loading transitions with canvas assets preloading.',
      timeline: '4 Weeks',
      outcomes: 'Near-instant page loading on dynamic mobile devices with zero fluid animation drops and high accessibility ratings.',
    },
  },
  {
    id: 'proj-billweave',
    title: 'Billweave',
    subtitle: 'SaaS Billing & Invoicing Platform',
    image: 'https://ik.imagekit.io/ul4fxruo1/Billweave?updatedAt=1766542036180',
    tags: ['Next.js', 'Stripe', 'React', 'MongoDB'],
    demoUrl: 'https://billweave.vercel.app/',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Designing automated multi-tier sub-billing cycles and securing webhook processing against duplicates.',
      solutions: 'Implemented idempotent request pipelines and integrated Stripe API triggers with centralized accounting ledgers.',
      timeline: '6 Weeks',
      outcomes: 'Successfully automated invoice notifications and simplified customer contract billing adjustments.',
    },
  },
  {
    id: 'proj-hireconnect',
    title: 'HireConnect',
    subtitle: 'Hiring Platform for Vendors & Trainers',
    image: 'https://ik.imagekit.io/ul4fxruo1/Hireconnect.png?updatedAt=1760361681326',
    tags: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'Auth0'],
    demoUrl: 'https://hirecon.vercel.app/',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Vendors and training facilitators struggled with real-time availability sync, resulting in double-bookings and delayed onboarding.',
      solutions: 'Architected a shared central calendar registry system with automatic email push triggers and real-time scheduling checks.',
      timeline: '8 Weeks',
      outcomes: 'Facilitated frictionless connections with a 45% reduction in coordinator delays and seamless vendor transactions.',
    },
  },
  {
    id: 'proj-anuppalam',
    title: 'Anuppalam',
    subtitle: 'Android Peer-to-Peer File Sharing App',
    image: 'https://ik.imagekit.io/ul4fxruo1/Anuppalam?updatedAt=1756017973212',
    tags: ['Kotlin', 'Android SDK', 'Wi-Fi Direct', 'P2P Protocol'],
    demoUrl: 'https://github.com/Yugananthanpalani',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Sharing large media arrays securely offline without cellular networks or centralized servers.',
      solutions: 'Developed socket connection controllers leveraging local Wi-Fi Direct socket transfers with encrypted byte chunk validation.',
      timeline: '6 Weeks',
      outcomes: 'Achieved local transfer speeds up to 40Mbps with zero network usage costs and zero central database dependency.',
    },
  },
  {
    id: 'proj-vivasayiai',
    title: 'Vivasayi AI App',
    subtitle: 'AI Farming Insights & Diagnostics',
    image: 'https://ik.imagekit.io/ul4fxruo1/viv?updatedAt=1756018188118',
    tags: ['Python', 'TensorFlow', 'React Native', 'FastAPI'],
    demoUrl: 'https://github.com/Yugananthanpalani',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Local farmers had limited cell reception, making heavy remote server AI image inference impossible.',
      solutions: 'Built a quantized MobileNet model running directly on-device within a lightweight client wrapper, optimizing cache allocations.',
      timeline: '10 Weeks',
      outcomes: 'Provided offline visual diagnosis of common leaf diseases in under 800ms with 92% diagnostic accuracy.',
    },
  },
  {
    id: 'proj-smartexp',
    title: 'SmartExp',
    subtitle: 'Expense Tracker with Analytics Dashboard',
    image: 'https://ik.imagekit.io/ul4fxruo1/smart?updatedAt=1756018318940',
    tags: ['TypeScript', 'Express', 'Node.js', 'Chart.js', 'MySQL'],
    demoUrl: 'https://github.com/Yugananthanpalani',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Aggregating bank ledger records and tracking daily budgets without manual ledger entry overhead.',
      solutions: 'Built automated PDF transaction parsing logic and integrated graphic visual dashboards mapping historical trends.',
      timeline: '5 Weeks',
      outcomes: 'Offered visual trends categorization allowing users to track recurring cash leakages in seconds with high accuracy.',
    },
  },
  {
    id: 'proj-ezhuthu',
    title: 'Ezhuthu',
    subtitle: 'AI-Powered Personal Notes App',
    image: 'https://ik.imagekit.io/ul4fxruo1/ChatGPT%20Image%20Aug%2024,%202025,%2012_17_15%20PM.png?updatedAt=1756018055692',
    tags: ['Next.js', 'OpenAI API', 'MongoDB', 'Tailwind CSS'],
    demoUrl: 'https://ezhuthu.vercel.app/',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Transcribing long thoughts and structuring audio notes into actionable summaries without layout lags.',
      solutions: 'Integrated OpenAI Whisper APIs for audio transcription and GPT-4 model prompts for automatic bullet-point formatting.',
      timeline: '6 Weeks',
      outcomes: 'Boosted notes organization efficiency by 3x with fully-indexed semantic text searches and rich formatting exports.',
    },
  },
  {
    id: 'proj-sara',
    title: 'AI Assistant (Sara)',
    subtitle: 'Speech & Text PWA Helper',
    image: 'https://ik.imagekit.io/ul4fxruo1/Sara%20Baner.png?updatedAt=1753964173462',
    tags: ['PWA', 'Web Speech API', 'Vite', 'OpenAI SDK'],
    demoUrl: 'https://github.com/Yugananthanpalani',
    githubUrl: 'https://github.com/Yugananthanpalani',
    caseStudy: {
      challenges: 'Building a responsive voice-command assistant that loads instantly offline as a progressive web application.',
      solutions: 'Integrated local service worker caches and synced speech outputs to the browser SpeechSynthesis module.',
      timeline: '8 Weeks',
      outcomes: 'Loads in under 400ms on mobile devices, providing seamless, hands-free personal productivity tools.',
    },
  }
];

export default function Projects() {
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 md:px-16 w-full max-w-none border-t border-white/5 relative">
      <div className="flex flex-col gap-12">
        
        {/* Title and Intro */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Showcase</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">Featured Project Archives</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
            A hand-picked selection of full-stack systems demonstrating robust performance, clean systems architecture, and code hygiene.
          </p>
        </div>

        {/* Projects Cards Grid - 4 columns in a row on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECTS_DATA.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-panel glass-panel-hover border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
            >
              {/* Preview image */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-zinc-900 select-none">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Glow layer overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>

              {/* Card Details */}
              <div className="p-4 text-left space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-zinc-950 border border-white/5 text-[9px] font-mono text-zinc-400 uppercase font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-white font-bold text-lg group-hover:text-brand-yellow transition-colors select-all">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light mt-1">{proj.subtitle}</p>
                </div>

                {/* Card Action Buttons */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
                  <button
                    onClick={() => setSelectedProj(proj)}
                    className="text-xs font-semibold font-mono text-brand-yellow hover:text-brand-orange flex items-center gap-1.5 transition-colors cursor-pointer interactive-item"
                  >
                    <BookOpen size={14} />
                    <span>View Case Study</span>
                  </button>

                  <div className="flex items-center gap-3">
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors"
                      title="GitHub Repository"
                    >
                      <svg className="w-4 h-4 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                        <path d="M9 18c-4.51 2-5-2-7-2" />
                      </svg>
                    </a>
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-white transition-colors"
                      title="Live Demo Link"
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Overlay */}
      <AnimatePresence>
        {selectedProj && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProj(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-zinc-950 border border-white/10 rounded-2xl shadow-2xl overflow-hidden glass-panel flex flex-col text-left max-h-[85vh]"
            >
              {/* Header */}
              <div className="flex justify-between items-start p-6 border-b border-white/5">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-yellow font-bold">Case Study Summary</span>
                  <h3 className="text-xl md:text-2xl font-display font-black text-white mt-1 select-all">{selectedProj.title}</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">{selectedProj.subtitle}</p>
                </div>
                <button
                  onClick={() => setSelectedProj(null)}
                  className="text-zinc-400 hover:text-white hover:bg-white/5 p-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Content body */}
              <div className="p-6 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800">


                {/* Grid blocks */}
                <div className="space-y-4 text-xs font-light text-zinc-300 leading-relaxed">
                  <div className="flex gap-3 items-start">
                    <div className="p-1.5 rounded bg-red-500/10 text-red-400 border border-red-500/20 shrink-0">
                      <AlertCircle size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm mb-1 uppercase font-mono tracking-wider">The Challenges</h4>
                      <p>{selectedProj.caseStudy.challenges}</p>
                    </div>
                  </div>

                  <div className="flex gap-3 items-start">
                    <div className="p-1.5 rounded bg-brand-yellow/10 text-brand-yellow border border-brand-yellow/20 shrink-0">
                      <Sparkles size={14} />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm mb-1 uppercase font-mono tracking-wider">The Solutions</h4>
                      <p>{selectedProj.caseStudy.solutions}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                    <div className="flex gap-3 items-start">
                      <div className="p-1.5 rounded bg-zinc-900 text-zinc-400 border border-white/5 shrink-0">
                        <Clock size={14} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs mb-0.5 uppercase font-mono tracking-wider">Project Timeline</h4>
                        <p className="text-zinc-400">{selectedProj.caseStudy.timeline}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="p-1.5 rounded bg-brand-orange/10 text-brand-orange border border-brand-orange/20 shrink-0">
                        <BarChart3 size={14} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs mb-0.5 uppercase font-mono tracking-wider">Measurable Outcomes</h4>
                        <p className="text-zinc-400">{selectedProj.caseStudy.outcomes}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-zinc-950 p-4 border-t border-white/5 flex justify-end gap-3">
                <a
                  href={selectedProj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5 text-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>Repository</span>
                </a>
                <a
                  href={selectedProj.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-brand-yellow hover:bg-yellow-500 text-black font-bold text-xs transition-transform hover:scale-[1.02] flex items-center gap-1.5"
                >
                  <ExternalLink size={12} />
                  <span>Live Demo</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
