"use client";

import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight, Share2, Sparkles, AlertTriangle } from "lucide-react";
import YearReviewHero from "./YearReviewHero";
import YearActivityChart from "./YearActivityChart";
import TopAuthorsLeaderboard from "./TopAuthorsLeaderboard";
import HighlightCards from "./HighlightCards";
import ThroughputChart from "./ThroughputChart";

interface EIPHeroKPIs {
  active: number;
  newDrafts: number;
  finalized: number;
  stagnant: number;
}

interface PRMonthlyActivity {
  month: string;
  created: number;
  merged: number;
  closed: number;
  openAtMonthEnd: number;
}

interface EditorStats {
  actor: string;
  total_actions: number;
  prs_touched: number;
  reviews: number;
  comments: number;
}

interface EIPThroughput {
  month: string;
  draft: number;
  review: number;
  lastCall: number;
  final: number;
}

interface PROpenState {
  totalOpen: number;
  medianAge: number;
  oldestPR: string;
}

interface YearReviewClientProps {
  year: string;
  kpis: EIPHeroKPIs | null;
  activity: PRMonthlyActivity[] | null;
  editors: EditorStats[] | null;
  throughput: EIPThroughput[] | null;
  openState: PROpenState | null;
  onYearChange?: (year: string) => void;
}

export default function YearReviewClient({
  year,
  kpis,
  activity,
  editors,
  throughput,
  openState,
  onYearChange,
}: YearReviewClientProps) {
  const navigate = useNavigate();

  // Derived aggregates as specified
  const totalCreated = activity
    ? activity.reduce((sum, item) => sum + item.created, 0)
    : 0;
  const totalFinalized = kpis ? kpis.finalized : 0;
  const activeProposals = kpis ? kpis.active : 0;
  const stagnantProposals = kpis ? kpis.stagnant : 0;

  const topEditor = editors && editors.length > 0 ? editors[0] : undefined;
  const medianAge = openState ? openState.medianAge : 0;

  const yearsOptions = ["2024", "2025", "2026"];

  const handleYearSelect = (newYear: string) => {
    if (onYearChange) {
      onYearChange(newYear);
    } else {
      navigate(`/insights/review/${newYear}`);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${year} Governance Wrapped`,
        text: `Check out the Ethereum Improvement Proposals (EIP) governance wrapped review for year ${year}!`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const hasData = kpis && activity && editors && throughput && openState;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Navigation & Header Actions */}
        <div id="review-header" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-6">
          <div className="flex items-center gap-4">
            <Link
              to="/insights"
              id="back-to-insights-btn"
              className="group flex items-center justify-center h-10 w-10 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-200"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            </Link>
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono tracking-wider uppercase mb-0.5">
                <span>EIP Analytics Portal</span>
                <ChevronRight size={10} />
                <span className="text-cyan-500 font-bold">Annual wrapped</span>
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">Year in Review</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Year navigation pills */}
            <div className="flex bg-zinc-900/50 p-1 rounded-xl border border-zinc-800/80">
              {yearsOptions.map((y) => (
                <button
                  key={y}
                  id={`year-btn-${y}`}
                  onClick={() => handleYearSelect(y)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                    year === y
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-inner"
                      : "text-zinc-500 hover:text-zinc-300 bg-transparent"
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>

            {/* Share action */}
            <button
              id="wrapped-share-btn"
              onClick={handleShare}
              className="flex items-center gap-2 h-9 px-4 rounded-xl border border-zinc-800 bg-zinc-900/40 text-xs font-semibold text-zinc-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-900 transition-all cursor-pointer"
            >
              <Share2 size={13} />
              <span>Share compilation</span>
            </button>
          </div>
        </div>

        {/* Dynamic loading or no data boundary */}
        {!hasData ? (
          <div className="flex flex-col items-center justify-center py-20 px-4 rounded-3xl border border-dashed border-zinc-800 bg-zinc-900/10 text-center">
            <div className="p-4 rounded-full bg-red-500/10 text-red-400 border border-red-500/20 mb-4 animate-bounce">
              <AlertTriangle size={32} />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              Data compilation incomplete
            </h3>
            <p className="text-zinc-500 text-sm max-w-md">
              We encountered an issue fetching EIP parameters for the year <span className="font-mono text-zinc-400 font-bold">{year}</span>. Double-check your oRPC analytics node.
            </p>
            <button
              onClick={() => handleYearSelect("2024")}
              className="mt-6 px-5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-mono font-bold transition-colors"
            >
              Load Reference Year 2024
            </button>
          </div>
        ) : (
          <div className="space-y-12 animate-fade-in">
            {/* HER0 KPI SECTION */}
            <section id="wrapped-hero-section">
              <YearReviewHero
                year={year}
                totalCreated={totalCreated}
                totalFinalized={totalFinalized}
                activeProposals={activeProposals}
                stagnantProposals={stagnantProposals}
              />
            </section>

            {/* TWO-COLUMN GRID OR SINGLE FOR TIMELINE, ROW HIGHLIGHTS, LEADERBOARD */}
            <div className="grid grid-cols-1 gap-12">
              {/* ACTIVITY TIMELINE CHART */}
              <section id="wrapped-activity-section">
                <YearActivityChart data={activity} />
              </section>

              {/* TOP AUTHORS LEADERBOARD */}
              <section id="wrapped-leaderboard-section">
                <TopAuthorsLeaderboard editors={editors} />
              </section>

              {/* HIGHLIGHT DETAILS */}
              <section id="wrapped-highlights-section">
                <HighlightCards topEditor={topEditor} medianAge={medianAge} />
              </section>

              {/* THROUGHPUT TRANSITION BLOCK */}
              <section id="wrapped-throughput-section">
                <ThroughputChart data={throughput} />
              </section>
            </div>
          </div>
        )}

        {/* FOOTER CALLOUT */}
        <footer id="wrapped-footer-container" className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 pb-12">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Sparkles size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                That’s a wrap on Ethereum EIP Governance for {year}!
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                EIPsInsight tracks live metadata updates, editors cycles, and proposals.
              </p>
            </div>
          </div>

          <Link
            to="/insights"
            id="footer-insights-link"
            className="group flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:bg-zinc-900 text-xs font-bold text-zinc-300 hover:text-white transition-all cursor-pointer hover:border-zinc-700"
          >
            <span>Explore more at EIPsInsight</span>
            <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </footer>
      </div>
    </div>
  );
}
