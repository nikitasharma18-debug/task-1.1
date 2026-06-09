"use client";

import { motion } from "motion/react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface MonthlyActivity {
  month: string;
  created: number;
  merged: number;
  closed: number;
  openAtMonthEnd: number;
}

interface ActivityChartProps {
  data: MonthlyActivity[];
}

export default function YearActivityChart({ data }: ActivityChartProps) {
  // Custom styled Tooltip matching glassmorphism design
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-zinc-700/50 bg-zinc-950/90 p-4 shadow-xl backdrop-blur-md">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {label} Activity
          </p>
          <div className="space-y-1.5 text-sm">
            {payload.map((p: any) => (
              <div key={p.name} className="flex items-center gap-4 justify-between">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  {p.name === "created"
                    ? "Submitted"
                    : p.name === "merged"
                    ? "Finalized"
                    : "Closed"}
                </span>
                <span className="font-mono font-bold" style={{ color: p.color }}>
                  {p.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      id="activity-timeline-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 md:p-8 backdrop-blur"
    >
      <div id="activity-chart-header" className="flex flex-col gap-1 mb-8">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          Monthly Proposal Activity
        </h2>
        <p className="text-zinc-500 text-sm">
          A monthly tracking of submitted, merged (finalized), and closed proposals.
        </p>
      </div>

      <div className="h-[350px] w-full" id="proposal-recharts-area-container">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20 text-zinc-400">
            No metrics available for this period.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCreated" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorMerged" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="colorClosed" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis
                stroke="#71717a"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#3f3f46", strokeWidth: 1 }} />
              <Legend
                verticalAlign="top"
                height={36}
                iconType="circle"
                iconSize={8}
                formatter={(value) => {
                  const label =
                    value === "created"
                      ? "Submitted"
                      : value === "merged"
                      ? "Finalized"
                      : "Closed";
                  return <span className="text-xs text-zinc-400 font-medium px-1">{label}</span>;
                }}
              />
              <Area
                type="monotone"
                dataKey="created"
                stroke="#22d3ee"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorCreated)"
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="merged"
                stroke="#34d399"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorMerged)"
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
              <Area
                type="monotone"
                dataKey="closed"
                stroke="#f87171"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorClosed)"
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
}
