"use client";

import { motion } from "motion/react";
import { Award, Zap, GitPullRequest, CalendarDays, TrendingDown } from "lucide-react";

interface EditorStats {
  actor: string;
  total_actions: number;
  prs_touched: number;
  reviews: number;
  comments: number;
}

interface HighlightCardsProps {
  topEditor?: EditorStats;
  medianAge: number;
}

export default function HighlightCards({ topEditor, medianAge }: HighlightCardsProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <motion.div
      id="highlights-row-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
    >
      {/* Card A: Most Active Editor */}
      <motion.div
        id="highlight-active-editor-card"
        variants={cardVariants}
        whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
        className="relative overflow-hidden rounded-3xl border border-amber-500/10 bg-amber-500/5 p-8 backdrop-blur"
      >
        <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-6 right-6 p-3 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
          <Award size={24} />
        </div>

        <span className="text-xs font-mono tracking-widest text-amber-500 uppercase font-semibold block mb-2">
          MVP TELEMETRY
        </span>
        <h3 className="text-2xl font-bold text-white mb-6">
          Most Active Editor
        </h3>

        {topEditor ? (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-600 shadow-xl shadow-amber-500/20 text-xl font-extrabold text-black font-mono">
                {topEditor.actor.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h4 className="text-xl font-bold text-white leading-tight">
                  {topEditor.actor}
                </h4>
                <p className="text-zinc-500 text-sm mt-0.5">EIP Editor & Reviewer</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/60">
              <div>
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider block">
                  Actions Processed
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <Zap size={14} className="text-amber-400" />
                  <span className="text-lg font-bold font-mono text-white">
                    {topEditor.total_actions}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-xs text-zinc-500 font-mono uppercase tracking-wider block">
                  PRs Coordinated
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <GitPullRequest size={14} className="text-zinc-400" />
                  <span className="text-lg font-bold font-mono text-zinc-300">
                    {topEditor.prs_touched}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-zinc-500">Editor statistics are unavailable.</p>
        )}
      </motion.div>

      {/* Card B: Median Time to Merge */}
      <motion.div
        id="highlight-median-merge-card"
        variants={cardVariants}
        whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
        className="relative overflow-hidden rounded-3xl border border-cyan-500/10 bg-cyan-500/5 p-8 backdrop-blur"
      >
        <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-6 right-6 p-3 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
          <TrendingDown size={24} />
        </div>

        <span className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-semibold block mb-2">
          VELOCITY RATIO
        </span>
        <h3 className="text-2xl font-bold text-white mb-6">
          Median Time to Merge
        </h3>

        <div className="space-y-6">
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black font-mono text-white tracking-tight">
              {medianAge}
            </span>
            <span className="text-xl font-bold text-cyan-400">days</span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed">
            The standard turnaround time for peer reviews, governance verification checks,
            and merging into the main improvement registry.
          </p>

          <div className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-950/40 border border-zinc-800/50 mt-2">
            <div className="p-1.5 rounded-lg bg-zinc-900 text-cyan-400 border border-zinc-800">
              <CalendarDays size={15} />
            </div>
            <span className="text-xs font-mono text-zinc-500">
              Derived from {medianAge}-day median active PR open state
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
