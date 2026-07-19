import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, ArrowUpRight, ArrowLeft, BookOpen } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  content: string[];
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: 'Optimizing React Hydration Trees for Sub-10ms FID',
    excerpt: 'Deep-dive into reducing layout thrashing and executing concurrent transition fibers in React 19 production codebases.',
    date: 'July 14, 2026',
    readTime: '6 min read',
    tags: ['React 19', 'Performance', 'Bundlers'],
    content: [
      'In high-scale SaaS dashboards, First Input Delay (FID) is a critical metric. When server-rendered layouts contain thousands of nested DOM nodes, React hydration must walk the entire tree, freezing the main thread and resulting in sluggish user experiences.',
      'To combat this, we can split state hydration using React 19 dynamic transition gates. By classifying low-priority nodes (like charts or analytics tables) under transition fibers, we yield runtime cycles to browser layout threads.',
      'Using requestIdleCallback inside render loops guarantees that input tracking triggers remain interactive. Re-evaluating bundling splitting patterns via dynamic import declarations reduced initial hydration packages by 65%.',
    ],
  },
  {
    id: 'post-2',
    title: 'Writing Memory-Safe High-Frequency Queues in Rust',
    excerpt: 'Achieving low latency API gateways by eliminating lock congestions and utilizing memory allocation pooling.',
    date: 'June 28, 2026',
    readTime: '9 min read',
    tags: ['Rust', 'Systems', 'Concurrency'],
    content: [
      'Lock contention is the enemy of throughput. In high-performance backend pipelines, scaling mutex bounds across multiple OS threads leads to scheduling delays and CPU cache misses.',
      'In Rust, we can design lock-free execution rings using ring buffers and atomic transaction handles. By allocating thread pools that communicate via lock-free channels, memory lock contention is reduced to zero.',
      'This architectural pattern allows us to process 120,000 requests/sec with predictable CPU usage, establishing a stable core gateway for distributed ledgers.',
    ],
  },
  {
    id: 'post-3',
    title: 'The Aesthetics of Glassmorphism in Futuristic UI Design',
    excerpt: 'Structuring elegant, responsive styling grids using backdrop filter parameters, glowing rings, and ambient shadow matrices.',
    date: 'May 19, 2026',
    readTime: '4 min read',
    tags: ['Design', 'CSS', 'UX'],
    content: [
      'Futuristic UI relies on depth, lighting, and transitions. Glassmorphism combines frosted transparency with dynamic blur to construct a multi-layered workspace environment.',
      'The secret to premium glass panel rendering is border contrast. Combining 1px semi-transparent borders with subtle inner box-shadows gives widgets an organic, physical weight in space.',
      'By tracking mouse movement coordinates, we can translate radial light sources across cards, rendering hover highlights that feel responsive and premium.',
    ],
  },
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-24 px-6 md:px-16 w-full max-w-7xl mx-auto border-t border-white/5 relative">
      <AnimatePresence mode="wait">
        {!selectedPost ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-12"
          >
            {/* Title */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
              <div className="space-y-3">
                <span className="text-xs uppercase font-mono tracking-widest text-brand-yellow font-bold">Insights</span>
                <h2 className="text-3xl md:text-5xl font-display font-black text-white">Technical Writing</h2>
              </div>
              <p className="text-zinc-400 text-sm max-w-md font-light leading-relaxed">
                Exploring systems engineering, frontend optimization techniques, and high-fidelity user interface aesthetics.
              </p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {BLOG_POSTS.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setSelectedPost(post)}
                  className="glass-panel glass-panel-hover border border-white/5 rounded-xl p-6 flex flex-col justify-between h-72 cursor-pointer relative group overflow-hidden"
                >
                  <div className="space-y-4">
                    {/* Meta info info */}
                    <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500 font-semibold select-none">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={10} />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-white font-bold text-base leading-snug group-hover:text-brand-yellow transition-colors select-all">
                      {post.title}
                    </h3>
                    <p className="text-zinc-400 text-xs font-light line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                    {/* Tags */}
                    <div className="flex gap-1.5 select-none">
                      {post.tags.slice(0, 2).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-zinc-950 border border-white/5 text-[9px] font-mono text-zinc-500 font-bold uppercase">
                          {t}
                        </span>
                      ))}
                    </div>
                    
                    <span className="text-xs font-semibold font-mono text-brand-yellow group-hover:text-brand-orange flex items-center gap-1 transition-colors">
                      <span>Read</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* Detailed Article Viewer */
          <motion.div
            key="article"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="text-left max-w-2xl mx-auto space-y-8"
          >
            {/* Back Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-2 text-xs font-semibold font-mono text-zinc-400 hover:text-brand-yellow transition-colors cursor-pointer interactive-item"
            >
              <ArrowLeft size={14} />
              <span>Back to Articles</span>
            </button>

            {/* Post Header */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {selectedPost.tags.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded-full bg-brand-yellow/10 border border-brand-yellow/20 text-[10px] font-mono text-brand-yellow font-bold uppercase">
                    {t}
                  </span>
                ))}
              </div>

              <h2 className="text-2xl md:text-4xl font-display font-black text-white leading-tight select-all">
                {selectedPost.title}
              </h2>

              <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 border-b border-white/5 pb-4 select-none">
                <span className="flex items-center gap-1">
                  <Calendar size={12} />
                  {selectedPost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {selectedPost.readTime}
                </span>
                <span className="flex items-center gap-1 text-brand-yellow">
                  <BookOpen size={12} />
                  Verified Article
                </span>
              </div>
            </div>

            {/* Post Content Paragraphs */}
            <div className="space-y-6 text-zinc-300 font-light text-sm md:text-base leading-relaxed">
              {selectedPost.content.map((p, idx) => (
                <p key={idx} className="select-all">
                  {p}
                </p>
              ))}
            </div>

            {/* Author Profile bottom block */}
            <div className="glass-panel border border-white/10 rounded-xl p-5 flex items-center gap-4 mt-12 select-all">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Yuga Profile avatar"
                className="w-10 h-10 rounded-full border border-brand-yellow/30 object-cover select-none"
              />
              <div>
                <h4 className="text-white font-bold text-xs">Authored by Yuga</h4>
                <p className="text-[10px] text-zinc-400 mt-0.5">Senior Full-Stack Architect specialized in system optimizations.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
