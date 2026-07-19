import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Cloud, Paintbrush, Cpu, TrendingUp } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  id: string;
  name: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
  skills: Skill[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Architectures',
    icon: Code2,
    skills: [
      { name: 'React 19 / React Native', level: 98 },
      { name: 'TypeScript / ESNext', level: 95 },
      { name: 'Vite / Next.js Bundles', level: 92 },
      { name: 'Tailwind CSS / Vanilla CSS', level: 95 },
      { name: 'Framer Motion / GSAP', level: 88 },
    ],
  },
  {
    id: 'backend',
    name: 'Backend Microservices',
    icon: Server,
    skills: [
      { name: 'Node.js / Fastify / NestJS', level: 94 },
      { name: 'Rust / Actix-web', level: 80 },
      { name: 'Go / Gin / gRPC APIs', level: 85 },
      { name: 'PostgreSQL / Prisma ORM', level: 90 },
      { name: 'Redis Cache Systems', level: 88 },
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud & Infrastructure',
    icon: Cloud,
    skills: [
      { name: 'Docker / Containerization', level: 90 },
      { name: 'Kubernetes Orchestration', level: 75 },
      { name: 'AWS Cloud Services', level: 85 },
      { name: 'CI/CD GitHub Actions', level: 92 },
      { name: 'Vercel / Netlify Systems', level: 95 },
    ],
  },
  {
    id: 'design',
    name: 'Product UI/UX Design',
    icon: Paintbrush,
    skills: [
      { name: 'Figma Vector Layouts', level: 85 },
      { name: 'Responsive Design Systems', level: 95 },
      { name: 'Design Tokens Architecture', level: 90 },
      { name: 'Motion Prototyping', level: 80 },
    ],
  },
];

interface Service {
  title: string;
  description: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
}

const SERVICES_DATA: Service[] = [
  {
    title: 'Enterprise Architecture',
    description: 'Designing modular, micro-frontend structures, monorepos, and scale foundations capable of supporting multi-tenant software apps.',
    icon: Cpu,
  },
  {
    title: 'Performance Optimization',
    description: 'Analyzing performance profiling metrics to achieve 100/100 Lighthouse audits. Solving rendering bottlenecks and bundling footprints.',
    icon: TrendingUp,
  },
  {
    title: 'API & Integration Layers',
    description: 'Developing low-latency RESTful, GraphQL, or gRPC communication gateways backed by SQL/NoSQL systems and memory caches.',
    icon: Server,
  },
];

export default function Skills() {
  const [activeCat, setActiveCat] = useState('frontend');

  const selectedCategory = SKILL_CATEGORIES.find((cat) => cat.id === activeCat) || SKILL_CATEGORIES[0];
  const CategoryIcon = selectedCategory.icon;

  return (
    <section id="skills" className="py-24 px-6 md:px-16 w-full max-w-none border-t border-white/5 relative">
      <div className="flex flex-col gap-16">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Capabilities</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">Skills & Service Layer</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
            Proficiency ratings backed by real-world enterprise deployments, open source work, and verified competitive benchmarks.
          </p>
        </div>

        {/* Main Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Categories Tab Selector (Left/Top) */}
          <div className="flex flex-col gap-2 text-left">
            <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-semibold mb-2">Categories</span>
            {SKILL_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCat(cat.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-semibold transition-all cursor-pointer ${
                    activeCat === cat.id
                      ? 'bg-zinc-900 border-brand-yellow text-white shadow-md'
                      : 'bg-zinc-950/40 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={16} className={activeCat === cat.id ? 'text-brand-yellow' : 'text-zinc-500'} />
                    <span>{cat.name}</span>
                  </div>
                  <span className="text-[10px] bg-zinc-900 border border-white/5 px-2 py-0.5 rounded text-zinc-500 font-mono">
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Skills Slider Panel (Middle/Col 2) */}
          <div className="glass-panel border border-white/10 rounded-xl p-6 md:col-span-2 text-left flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 border-b border-white/5 pb-3">
                <CategoryIcon size={18} className="text-brand-yellow" />
                <h3 className="text-white font-bold text-base select-all">{selectedCategory.name}</h3>
              </div>

              {/* Skills Proficiencies */}
              <div className="space-y-4">
                {selectedCategory.skills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-xs font-mono font-medium">
                      <span className="text-zinc-300">{skill.name}</span>
                      <span className="text-brand-yellow">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-1.5 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="bg-brand-yellow h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-[10px] text-zinc-500 italic mt-6 select-none">
              * Proficiencies represent active usage in production-grade systems, calculated against bundling, responsiveness, and memory bounds.
            </p>
          </div>
        </div>



        {/* Services Render */}
        <div className="space-y-8 text-left">
          <span className="text-xs uppercase font-mono tracking-widest text-zinc-500 font-semibold select-none">Client Offerings</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service, idx) => {
              const ServiceIcon = service.icon;
              return (
                <div
                  key={idx}
                  className="glass-panel glass-panel-hover border border-white/5 rounded-xl p-6 flex flex-col justify-between h-56 text-left relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-yellow/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                  
                  <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/5 text-brand-yellow group-hover:text-brand-orange transition-colors w-fit">
                    <ServiceIcon size={18} />
                  </div>
                  
                  <div className="space-y-2 mt-6">
                    <h4 className="text-white font-bold text-base tracking-tight select-all">{service.title}</h4>
                    <p className="text-zinc-400 text-[11px] font-light leading-relaxed">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
