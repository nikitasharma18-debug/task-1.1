/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route, Link, useParams } from "react-router-dom";
import { Sparkles, ArrowRight, Activity, Cpu, ShieldCheck, Github, ExternalLink } from "lucide-react";
import YearPage from "./app/insights/review/[year]/page";

// Client-side wrapper resolving async Next.js Server Component page structure
function YearPageWrapper() {
  const { year } = useParams<{ year: string }>();
  const [pageElement, setPageElement] = useState<React.ReactNode | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (year) {
      setLoading(true);
      // Execute the async server page component directly
      YearPage({ params: { year } })
        .then((el) => {
          setPageElement(el);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Rendering async server component failed:", err);
          setPageElement(
            <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 p-6 text-center text-red-500">
              <h3 className="text-xl font-bold">Failed to load year metrics</h3>
              <p className="text-zinc-500 text-sm mt-2 font-mono">Check system console console logs.</p>
            </div>
          );
          setLoading(false);
        });
    }
  }, [year]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-cyan-400 font-mono text-xs">
        <div className="flex flex-col items-center gap-4">
          <span className="h-8 w-8 border-2 border-cyan-500/10 border-t-cyan-500 rounded-full animate-spin" />
          <span className="text-zinc-500 tracking-wider">INIT TELEMETRY SECTOR...</span>
        </div>
      </div>
    );
  }

  return <>{pageElement}</>;
}

// Gorgeous general hub layout matching the elegant high-fidelity style.
function MainHub() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden">
      {/* Dynamic ambient background blur circles */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Navigation bar banner */}
      <header className="border-b border-zinc-900 bg-zinc-950/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-500 p-0.5 shadow-lg shadow-cyan-500/10 flex items-center justify-center">
              <Activity className="text-zinc-950" size={16} />
            </div>
            <span className="font-extrabold text-sm tracking-widest uppercase bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
              EIPsInsight
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <a
              href="https://github.com/ethereum/EIPs"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github size={14} />
              <span>ethereum/EIPs</span>
              <ExternalLink size={10} className="text-zinc-600" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 space-y-16">
        {/* Banner Hero */}
        <section className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
            <Sparkles size={12} className="text-cyan-400 animate-pulse" />
            <span>Core Ethereum Governance Registry Protocol</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
            EIP Governance <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Year In Review
            </span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed font-normal">
            An interactive metrics suite detailing peer-review telemetry, editor activity stats, stagnant proposal backlogs, and standard state transitions.
          </p>
        </section>

        {/* Years wrapped cards selection section */}
        <section id="wrapped-selection-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Year 2024 Wrapped Card */}
          <Link
            to="/insights/review/2024"
            id="wrapped-2024-selection-card"
            className="group relative overflow-hidden rounded-3xl border border-zinc-800 hover:border-cyan-500/30 bg-zinc-900/30 p-8 backdrop-blur transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/5 hover:-translate-y-1 flex flex-col justify-between h-80"
          >
            <div className="absolute top-0 right-0 p-8 opacity-15 text-cyan-500 group-hover:scale-110 group-hover:opacity-20 transition-all duration-300">
              <Cpu size={128} />
            </div>

            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
                2024 COMPILATION
              </span>
              <h3 className="text-3xl font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                2024 Wrapped
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                Explore the EIP throughput standardisation speed, top editors contributions, and metrics timeline that shaped 2024.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-400 group-hover:text-cyan-400 transition-colors pt-6 border-t border-zinc-900">
              <span>EXPLORE COMPILATION</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Year 2025 Wrapped Card */}
          <Link
            to="/insights/review/2025"
            id="wrapped-2025-selection-card"
            className="group relative overflow-hidden rounded-3xl border border-zinc-800 hover:border-emerald-500/30 bg-zinc-900/30 p-8 backdrop-blur transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/5 hover:-translate-y-1 flex flex-col justify-between h-80"
          >
            <div className="absolute top-0 right-0 p-8 opacity-15 text-emerald-500 group-hover:scale-110 group-hover:opacity-20 transition-all duration-300">
              <ShieldCheck size={128} />
            </div>

            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
                210+ PROPOSAL CYCLES
              </span>
              <h3 className="text-3xl font-extrabold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                2025 Wrapped
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                Review the latest active consensus draft states, editor commenting telemetry, and standard merge velocity charts.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-400 group-hover:text-emerald-400 transition-colors pt-6 border-t border-zinc-900">
              <span>EXPLORE COMPILATION</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </section>

        {/* Feature Highlights bento section */}
        <section className="bg-zinc-900/10 border border-zinc-900 rounded-3xl p-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="h-9 w-9 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-900 flex items-center justify-center mb-4">
              <Activity size={18} />
            </div>
            <h4 className="font-bold text-white text-base mb-1">Live oRPC Engine</h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Every data parameter, active standard count, and editor leaderboard row is fetched via real typed procedures.
            </p>
          </div>
          <div>
            <div className="h-9 w-9 rounded-xl bg-orange-950 text-orange-400 border border-orange-900 flex items-center justify-center mb-4">
              <Sparkles size={18} />
            </div>
            <h4 className="font-bold text-white text-base mb-1">Telemetry Analytics</h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Tracks the entire state transition lifecycle of Ethereum from drafts to fully vetted peer consensus standards.
            </p>
          </div>
          <div>
            <div className="h-9 w-9 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-900 flex items-center justify-center mb-4">
              <ShieldCheck size={18} />
            </div>
            <h4 className="font-bold text-white text-base mb-1">Editor Leaderboards</h4>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Honoring peer coordination efforts of core editors who filter and merge every protocol level specification.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-650 font-mono tracking-wider max-w-7xl mx-auto px-4 mt-20">
        EIPsInsight Wrap compilation system. Hand-crafted using Tailwind CSS v4 and React 19.
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainHub />} />
        <Route path="/insights" element={<MainHub />} />
        <Route path="/insights/review/:year" element={<YearPageWrapper />} />
        <Route path="*" element={<MainHub />} />
      </Routes>
    </HashRouter>
  );
}
