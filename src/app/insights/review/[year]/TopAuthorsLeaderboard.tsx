"use client";

import { motion } from "motion/react";
import { Trophy, MessageSquare, Star, Eye } from "lucide-react";

interface EditorStats {
  actor: string;
  total_actions: number;
  prs_touched: number;
  reviews: number;
  comments: number;
}

interface LeaderboardProps {
  editors: EditorStats[];
}

export default function TopAuthorsLeaderboard({ editors }: LeaderboardProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -25 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 90, damping: 15 },
    },
  };

  const getRankTheme = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          banner: "bg-amber-500/10 border-amber-500/30 text-amber-400",
          badge: "bg-amber-500/20 border-amber-500/40 text-amber-400 shadow-lg shadow-amber-500/10",
          glow: "shadow-[inset_0_1px_1px_rgba(251,191,36,0.15)] bg-gradient-to-r from-amber-500/5 to-transparent",
          trophy: "text-amber-400",
        };
      case 2:
        return {
          banner: "bg-slate-400/10 border-slate-400/30 text-slate-300",
          badge: "bg-slate-400/20 border-slate-400/40 text-slate-300 shadow-lg shadow-slate-400/10",
          glow: "shadow-[inset_0_1px_1px_rgba(156,163,175,0.15)] bg-gradient-to-r from-slate-400/5 to-transparent",
          trophy: "text-slate-300",
        };
      case 3:
        return {
          banner: "bg-amber-700/10 border-amber-700/30 text-amber-600",
          badge: "bg-amber-700/20 border-amber-700/40 text-amber-600 shadow-lg shadow-amber-700/10",
          glow: "shadow-[inset_0_1px_1px_rgba(180,83,9,0.15)] bg-gradient-to-r from-amber-700/5 to-transparent",
          trophy: "text-amber-600",
        };
      default:
        return {
          banner: "border-zinc-800 bg-transparent text-zinc-400",
          badge: "bg-zinc-800/50 border-zinc-700 text-zinc-400",
          glow: "",
          trophy: "hidden",
        };
    }
  };

  return (
    <motion.div
      id="leaderboard-section-container"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900/20 p-6 md:p-8 backdrop-blur"
    >
      <div id="leaderboard-header" className="flex flex-col gap-1 mb-8">
        <div className="flex items-center gap-2">
          <Trophy className="text-amber-400" size={24} />
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
            Top Authors & Editors of the Year
          </h2>
        </div>
        <p className="text-zinc-500 text-sm">
          Ranked by overall actions (PR reviews, modifications, review states, and comments) processed on the registry.
        </p>
      </div>

      <div className="overflow-x-auto w-full" id="leaderboard-table-container">
        {editors.length === 0 ? (
          <div className="flex h-48 items-center justify-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20 text-zinc-400">
            Telemetry metrics are unavailable for this range.
          </div>
        ) : (
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-xs font-mono tracking-widest uppercase">
                <th className="py-4 px-4 font-semibold w-16">Rank</th>
                <th className="py-4 px-4 font-semibold">Author / Editor</th>
                <th className="py-4 px-4 font-semibold text-center">PRs Touched</th>
                <th className="py-4 px-4 font-semibold text-center">Reviews</th>
                <th className="py-4 px-4 font-semibold text-center">Comments</th>
                <th className="py-4 px-4 font-semibold text-right">Total Actions</th>
              </tr>
            </thead>
            <motion.tbody
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="divide-y divide-zinc-900"
            >
              {editors.map((editor, idx) => {
                const rank = idx + 1;
                const theme = getRankTheme(rank);

                return (
                  <motion.tr
                    id={`leaderboard-row-${rank}`}
                    variants={itemVariants}
                    whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.02)" }}
                    key={editor.actor}
                    className={`group border-b border-zinc-900 text-sm leading-none transition-colors ${theme.glow}`}
                  >
                    {/* Rank cell with trophy */}
                    <td className="py-4 px-4 font-mono font-bold">
                      <div className="flex items-center gap-2">
                        {rank <= 3 ? (
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold ${theme.badge}`}
                          >
                            {rank}
                          </div>
                        ) : (
                          <span className="text-zinc-500 pl-3">{rank}</span>
                        )}
                        {rank <= 3 && (
                          <Trophy className={theme.trophy} size={15} />
                        )}
                      </div>
                    </td>

                    {/* Editor Author handle */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        {/* Placeholder dynamic initial badge avatar */}
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800 border border-zinc-700 text-xs font-bold text-zinc-300 font-mono">
                          {editor.actor.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <span className="font-semibold text-zinc-200 group-hover:text-cyan-400 transition-colors">
                            {editor.actor}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* PRs Touched */}
                    <td className="py-4 px-4 text-center font-mono text-zinc-300">
                      <div className="flex items-center justify-center gap-1.5">
                        <Star size={13} className="text-zinc-600" />
                        {editor.prs_touched}
                      </div>
                    </td>

                    {/* Reviews */}
                    <td className="py-4 px-4 text-center font-mono text-zinc-300">
                      <div className="flex items-center justify-center gap-1.5">
                        <Eye size={13} className="text-zinc-600" />
                        {editor.reviews}
                      </div>
                    </td>

                    {/* Comments */}
                    <td className="py-4 px-4 text-center font-mono text-zinc-300">
                      <div className="flex items-center justify-center gap-1.5">
                        <MessageSquare size={13} className="text-zinc-600" />
                        {editor.comments}
                      </div>
                    </td>

                    {/* Total Actions */}
                    <td className="py-4 px-4 text-right font-mono text-base font-bold text-zinc-100 pr-6">
                      <span className={rank === 1 ? "text-amber-400" : rank === 2 ? "text-slate-300" : rank === 3 ? "text-amber-600" : ""}>
                        {editor.total_actions}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </motion.tbody>
          </table>
        )}
      </div>
    </motion.div>
  );
}
