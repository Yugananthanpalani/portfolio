import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Briefcase, GraduationCap, Trophy } from 'lucide-react';

interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  category: 'experience' | 'education' | 'milestones';
  description: string;
  skills?: string[];
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    id: 'exp-1',
    title: 'Senior Full-Stack Architect',
    subtitle: 'Apex Systems (Remote)',
    duration: '2024 - Present',
    category: 'experience',
    description: 'Lead engineer for high-frequency cloud dashboards. Designed and implemented React 19 micro-frontend architectures and scaled NestJS endpoints handling 50k requests/min. Reduced bundle loads by 40%.',
    skills: ['React 19', 'TypeScript', 'Node.js', 'NestJS', 'GraphQL', 'AWS'],
  },
  {
    id: 'mile-1',
    title: 'Awwwards Creative Developer Nominee',
    subtitle: 'Global Recognition',
    duration: '2025',
    category: 'milestones',
    description: 'Nominated for Awwwards Creative Developer of the Year for high-performance visual architectures using custom WebGL and Framer Motion pipelines.',
  },
  {
    id: 'exp-2',
    title: 'Senior Software Engineer',
    subtitle: 'Stripe (San Francisco)',
    duration: '2022 - 2024',
    category: 'experience',
    description: 'Refined checkout component bundles and optimized Webpack/Vite loaders. Partnered with product designers to design luxury interactive payment states. Decreased page latency by 25%.',
    skills: ['React', 'Next.js', 'Vite', 'CSS Modules', 'Redux Toolkit', 'Jest'],
  },
  {
    id: 'edu-1',
    title: 'M.S. in Computer Science',
    subtitle: 'Stanford University',
    duration: '2020 - 2022',
    category: 'education',
    description: 'Specialization in Distributed Systems & Web Architectures. Graduate thesis on WebGL optimization techniques for browser-based CAD renderings.',
  },
  {
    id: 'exp-3',
    title: 'Full-Stack Developer',
    subtitle: 'Vercel (Contract)',
    duration: '2020 - 2022',
    category: 'experience',
    description: 'Maintained starter project templates and built custom dashboards for Vercel deploy pages. Created optimized micro-interactions for marketing assets.',
    skills: ['Next.js', 'Tailwind CSS', 'Vercel Serverless', 'PostgreSQL'],
  },
  {
    id: 'edu-2',
    title: 'B.S. in Computer Engineering',
    subtitle: 'UC Berkeley',
    duration: '2016 - 2020',
    category: 'education',
    description: 'Undergraduate study focused on Operating Systems and UI frameworks. President of Berkeley Web Development Student Association.',
  },
];

export default function Timeline() {
  const [filter, setFilter] = useState<'all' | 'experience' | 'education' | 'milestones'>('all');

  const filteredData = TIMELINE_DATA.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const getIcon = (category: string) => {
    switch (category) {
      case 'experience':
        return <Briefcase size={16} />;
      case 'education':
        return <GraduationCap size={16} />;
      case 'milestones':
        return <Trophy size={16} />;
      default:
        return <Calendar size={16} />;
    }
  };

  return (
    <section id="timeline" className="py-24 px-6 md:px-16 w-full max-w-7xl mx-auto border-t border-white/5 relative">
      {/* Glow highlight behind timeline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-yellow/5 blur-3xl pointer-events-none -z-15" />

      <div className="flex flex-col gap-12">
        {/* Header and filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Career Roadmap</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">The Journey Timeline</h2>
          </div>
          
          {/* Filters tabs */}
          <div className="flex flex-wrap gap-2 p-1 bg-zinc-950 border border-white/5 rounded-lg text-xs font-semibold font-mono">
            {(['all', 'experience', 'education', 'milestones'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-md uppercase tracking-wider transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-brand-yellow text-black font-bold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-white/10 ml-4 md:ml-32 py-4 space-y-12 text-left">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-8 md:pl-12 group"
              >
                {/* Glowing Node Dot */}
                <div className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full bg-zinc-950 border-2 border-white/10 flex items-center justify-center text-zinc-400 group-hover:border-brand-yellow group-hover:text-brand-yellow group-hover:scale-110 transition-all duration-300 shadow-lg shadow-black ring-4 ring-zinc-950">
                  {getIcon(item.category)}
                </div>

                {/* Left Date Panel (Desktop only) */}
                <div className="hidden md:block absolute -left-36 top-1 text-right w-28 text-xs font-mono text-zinc-400 select-none">
                  <span className="font-semibold text-brand-yellow group-hover:text-brand-orange transition-colors">
                    {item.duration}
                  </span>
                </div>

                {/* Floating Detail Card */}
                <div className="glass-panel glass-panel-hover border border-white/5 rounded-xl p-6 relative">
                  {/* Date badge for mobile layout */}
                  <span className="md:hidden inline-block text-[10px] font-mono text-brand-yellow mb-2 font-semibold">
                    {item.duration}
                  </span>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <div>
                      <h3 className="text-white font-bold text-base leading-snug group-hover:text-brand-yellow transition-colors select-all">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-semibold">{item.subtitle}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-zinc-900 border border-white/5 text-[9px] uppercase font-mono text-zinc-500 font-bold w-fit">
                      {item.category}
                    </span>
                  </div>

                  <p className="text-zinc-300 text-xs font-light leading-relaxed mt-4">
                    {item.description}
                  </p>

                  {/* Skills/Tags */}
                  {item.skills && (
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full bg-zinc-950 border border-white/5 text-[10px] font-mono text-zinc-400 font-medium hover:border-brand-yellow/30 hover:text-brand-yellow transition-colors select-none"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
