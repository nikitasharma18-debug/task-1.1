"use client";

import { motion } from "motion/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface EIPThroughput {
  month: string;
  draft: number;
  review: number;
  lastCall: number;
  final: number;
}

interface ThroughputChartProps {
  data: EIPThroughput[];
}

export default function ThroughputChart({ data }: ThroughputChartProps) {
  // Custom styled Tooltip matching status dashboard theme
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-zinc-700/50 bg-zinc-950/90 p-4 shadow-xl backdrop-blur-md">
          <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {label} Throughput
          </p>
          <div className="space-y-1.5 text-sm">
            {payload.map((p: any) => (
              <div key={p.name} className="flex items-center gap-4 justify-between">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: p.color }}
                  />
                  {p.name.charAt(0).toUpperCase() + p.name.slice(1).replace("lastCall", "Last Call")}
                </span>
                <span className="font-mono font-bold" style={{ color: p.color }}>
                  {p.value} EIPs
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
      id="throughput-section-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 md:p-8 backdrop-blur"
    >
      <div id="throughput-chart-header" className="flex flex-col gap-1 mb-8">
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          EIP Throughput — Statuses Reached
        </h2>
        <p className="text-zinc-500 text-sm">
          Transition distribution detailing draft progression, editor review cycles, public last call parameters, and final standardization blocks.
        </p>
      </div>

      <div className="h-[350px] w-full" id="throughput-recharts-bar-container">
        {data.length === 0 ? (
          <div className="flex h-full items-center justify-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20 text-zinc-400">
            Throughput records are unavailable for this range.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255, 255, 255, 0.02)" }} />
              <Legend
                verticalAlign="top"
                height={36}
                iconType="circle"
                iconSize={8}
                formatter={(value) => {
                  const label =
                    value === "draft"
                      ? "Draft"
                      : value === "review"
                      ? "Review"
                      : value === "lastCall"
                      ? "Last Call"
                      : "Final";
                  return <span className="text-xs text-zinc-400 font-medium px-1">{label}</span>;
                }}
              />
              <Bar dataKey="draft" stackId="status" fill="#2563eb" radius={[0, 0, 0, 0]} />
              <Bar dataKey="review" stackId="status" fill="#06b6d4" radius={[0, 0, 0, 0]} />
              <Bar dataKey="lastCall" stackId="status" fill="#f59e0b" radius={[0, 0, 0, 0]} />
              <Bar dataKey="final" stackId="status" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
}
