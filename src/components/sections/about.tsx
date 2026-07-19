import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Coffee, Code, Layers, Globe } from 'lucide-react';

interface MetricProps {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ComponentType<{ size: number; className?: string }>;
}

function Counter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const totalSteps = 60;
    const stepTime = duration / totalSteps;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function About() {
  const metrics: MetricProps[] = [
    { label: 'Lines of Code Written', value: 240000, suffix: '+', icon: Code },
    { label: 'Successful Projects', value: 30, suffix: '+', icon: Layers },
    { label: 'Cups of Coffee Brewed', value: 1820, suffix: '', icon: Coffee },
    { label: 'Active Web Deployments', value: 5, suffix: '+', icon: Globe },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-16 w-full max-w-none border-t border-white/5 relative">
      <div className="flex flex-col gap-12">
        {/* Title details */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Biography</span>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white">Engineering with Premium Vision</h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
            Architecting robust software with a strong eye for detail, modern micro-interactions, responsive typography, and optimal page performance.
          </p>
        </div>

        {/* Narrative bio grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="md:col-span-2 space-y-6 text-zinc-300 text-sm font-light leading-relaxed">
            <p>
              My journey began 6+ years ago, crafting high-performance user interfaces and building modular APIs. Over time, I’ve refined my process to focus on developer experience, type safety, and fast render trees.
            </p>
            <p>
              I specialize in bridging the gap between design and engineering. By utilizing modern frameworks like React and Vite alongside design tokens, I build websites that load in milliseconds and feel incredibly alive through micro-animations.
            </p>
            <p>
              Whether it's configuring Kubernetes clusters, writing WebGL shaders, or optimizing Postgres queries, I aim for clean abstraction models and scalable foundations.
            </p>
          </div>

          {/* Quick info list card */}
          <div className="glass-panel border border-white/10 rounded-xl p-6 flex flex-col justify-between space-y-4">
            <h3 className="text-white font-bold text-base border-b border-white/5 pb-2">Technical Core</h3>
            <ul className="space-y-2 text-xs font-mono text-zinc-400">
              <li className="flex justify-between"><span className="text-zinc-500">Stack:</span> <span className="text-brand-yellow">TS, React, Go, Rust</span></li>
              <li className="flex justify-between"><span className="text-zinc-500">Design:</span> <span className="text-white">Framer, Figma, CSS</span></li>
              <li className="flex justify-between"><span className="text-zinc-500">API:</span> <span className="text-white">GraphQL, REST, gRPC</span></li>
              <li className="flex justify-between"><span className="text-zinc-500">Ops:</span> <span className="text-brand-orange">Docker, AWS, Vercel</span></li>
              <li className="flex justify-between"><span className="text-zinc-500">LeetCode:</span> <span className="text-white">Top 2.4% Rank</span></li>
            </ul>
          </div>
        </div>

        {/* Metrics/Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel glass-panel-hover border border-white/5 rounded-xl p-5 flex flex-col items-center justify-center text-center relative group"
              >
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/5 text-brand-yellow group-hover:text-brand-orange transition-colors mb-3">
                  <Icon size={18} />
                </div>
                
                <h4 className="text-2xl md:text-3xl font-display font-black text-white">
                  <Counter value={metric.value} />
                  <span className="text-brand-orange">{metric.suffix}</span>
                </h4>
                
                <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 mt-1 font-semibold">
                  {metric.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
