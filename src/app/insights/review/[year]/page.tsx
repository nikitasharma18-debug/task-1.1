/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense } from "react";
import { Link } from "react-router-dom"; // compatible with browser-bundles
import { AlertCircle, ArrowLeft } from "lucide-react";
import {
  getEIPHeroKPIs,
  getPRMonthlyActivity,
  getEditorsLeaderboard,
  getEIPThroughput,
  getPROpenState,
} from "../../../../server/orpc/procedures/analytics";
import YearReviewClient from "./YearReviewClient";

interface PageProps {
  params: Promise<{ year: string }> | { year: string };
}

export default async function YearPage({ params }: PageProps) {
  // Gracefully handle both Next.js 15+ async params and regular objects
  const resolvedParams = "then" in params ? await params : params;
  const year = resolvedParams.year;

  // Validate the year is a 4-digit token
  const isValidYear = /^\d{4}$/.test(year);

  if (!isValidYear) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-zinc-100 p-6 text-center">
        <div className="max-w-md border border-zinc-850 bg-zinc-900/30 p-8 rounded-3xl backdrop-blur relative overflow-hidden">
          {/* Neon backdrop */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-red-500/10 rounded-full blur-2xl" />

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 mb-6 animate-pulse">
            <AlertCircle size={28} />
          </div>

          <h1 className="text-2xl font-extrabold text-white mb-2 tracking-tight">
            Invalid Year Signature
          </h1>
          <p className="text-zinc-400 text-sm mb-8 leading-relaxed">
            The annual review compilation link is designed as <code className="text-red-400 bg-red-500/5 px-2 py-0.5 rounded border border-red-500/10 font-mono text-xs">/insights/review/[year]</code> where the year is a valid 4-digit number.
          </p>

          <Link
            to="/insights"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-mono font-bold transition-all hover:border-zinc-700 hover:bg-zinc-900/80"
          >
            <ArrowLeft size={14} />
            <span>Go Back to Insights</span>
          </Link>
        </div>
      </div>
    );
  }

  // Bind EIPS context globally for procedures fetching (so throughput & open states align)
  (globalThis as any).__EIPS_ACTIVE_YEAR__ = year;

  // Fetch all EIP governance metrics concurrently via direct procedures call
  let kpis = null;
  let activity = null;
  let editors = null;
  let throughput = null;
  let openState = null;

  try {
    const [kpisRes, activityRes, editorsRes, throughputRes, openStateRes] = await Promise.all([
      getEIPHeroKPIs({ repo: null, periodStart: `${year}-01-01` }),
      getPRMonthlyActivity({ repo: null, from: `${year}-01`, to: `${year}-12` }),
      getEditorsLeaderboard({ repo: null, from: `${year}-01-01`, to: `${year}-12-31`, limit: 10 }),
      getEIPThroughput({ repo: null, months: 12 }),
      getPROpenState({ repo: null }),
    ]);

    kpis = kpisRes;
    activity = activityRes;
    editors = editorsRes;
    throughput = throughputRes;
    openState = openStateRes;
  } catch (error) {
    console.error("Failed compiling oRPC procedural state:", error);
  }

  // Render Client elements inside Suspense boundaries with matching loader skeletons
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-cyan-400 font-mono text-sm py-40">
          <div className="flex flex-col items-center gap-4">
            <span className="h-10 w-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin" />
            <span className="animate-pulse tracking-widest text-xs uppercase text-zinc-500 font-bold">
              Compiling telemetry metrics...
            </span>
          </div>
        </div>
      }
    >
      <YearReviewClient
        year={year}
        kpis={kpis}
        activity={activity}
        editors={editors}
        throughput={throughput}
        openState={openState}
      />
    </Suspense>
  );
}
