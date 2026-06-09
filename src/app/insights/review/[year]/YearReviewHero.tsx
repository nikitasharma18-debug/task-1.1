"use client";

import { useEffect, useState } from "react";
import { animate } from "motion";
import { motion } from "motion/react";
import { FilePlus, FileCheck, Users, Clock } from "lucide-react";

interface HeroProps {
  year: string;
  totalCreated: number;
  totalFinalized: number;
  activeProposals: number;
  stagnantProposals: number;
}

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <span>{count.toLocaleString()}</span>;
}

export default function YearReviewHero({
  year,
  totalCreated,
  totalFinalized,
  activeProposals,
  stagnantProposals,
}: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      id="wrapped-hero-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full overflow-hidden rounded-3xl bg-radial from-zinc-900/50 to-zinc-950 p-8 md:p-12 border border-zinc-800"
    >
      {/* Decorative background glows */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Heading */}
      <div className="max-w-3xl mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-xs font-mono tracking-wider text-cyan-300 uppercase">
            EIPsInsight Wrap-Up
          </span>
        </motion.div>

        <h1
          id="wrapped-hero-heading"
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent"
        >
          {year} Governance Wrapped
        </h1>
        <p className="text-zinc-400 text-lg sm:text-xl font-normal leading-relaxed">
          A high-fidelity audit of Ethereum Improvement Proposals, editor telemetry,
          and peer review momentum that defined Ethereum’s governance standard this past year.
        </p>
      </div>

      {/* Glassmorphic KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {/* KPI 1: Total Created */}
        <motion.div
          id="kpi-created-card"
          variants={cardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 text-cyan-400">
            <FilePlus size={72} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <FilePlus size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-400">Proposals Created</span>
          </div>
          <div className="text-3xl font-bold font-mono text-white tracking-tight">
            <Counter value={totalCreated} />
          </div>
          <p className="text-xs text-zinc-500 mt-2 font-mono">
            New community drafts submitted
          </p>
        </motion.div>

        {/* KPI 2: Total Finalized */}
        <motion.div
          id="kpi-finalized-card"
          variants={cardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 text-emerald-400">
            <FileCheck size={72} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <FileCheck size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-400">Finalized EIPs</span>
          </div>
          <div className="text-3xl font-bold font-mono text-emerald-400 tracking-tight">
            <Counter value={totalFinalized} />
          </div>
          <p className="text-xs text-zinc-500 mt-2 font-mono">
            Merged into immutable standard
          </p>
        </motion.div>

        {/* KPI 3: Active */}
        <motion.div
          id="kpi-active-card"
          variants={cardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 text-indigo-400">
            <Users size={72} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Users size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-400">Active Proposals</span>
          </div>
          <div className="text-3xl font-bold font-mono text-white tracking-tight">
            <Counter value={activeProposals} />
          </div>
          <p className="text-xs text-zinc-500 mt-2 font-mono">
            Currently undergoing peer review
          </p>
        </motion.div>

        {/* KPI 4: Stagnant */}
        <motion.div
          id="kpi-stagnant-card"
          variants={cardVariants}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-6"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 text-red-400">
            <Clock size={72} />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20">
              <Clock size={20} />
            </div>
            <span className="text-sm font-medium text-zinc-400">Stagnant Drafts</span>
          </div>
          <div className="text-3xl font-bold font-mono text-zinc-400 tracking-tight">
            <Counter value={stagnantProposals} />
          </div>
          <p className="text-xs text-zinc-500 mt-2 font-mono">
            Inactive for over six months
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
