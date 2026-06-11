"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart2, Calendar, TrendingUp, Sparkles } from "lucide-react";

export default function ActivityCard() {
  const [activeMode, setActiveMode] = useState<"chart" | "heatmap">("chart");

  const chartData = [
    { label: "Mon", hours: 2.5 },
    { label: "Tue", hours: 4.2 },
    { label: "Wed", hours: 1.8 },
    { label: "Thu", hours: 5.5 },
    { label: "Fri", hours: 3.0 },
    { label: "Sat", hours: 6.2 },
    { label: "Sun", hours: 4.8 },
  ];

  const maxHours = Math.max(...chartData.map((d) => d.hours));
  const heightMultiplier = 120 / maxHours;

  const points = chartData.map((d, i) => {
    const x = 30 + i * 55;
    const y = 140 - d.hours * heightMultiplier;
    return { x, y, label: d.label, hours: d.hours };
  });

  const pathD = `M ${points.map((p) => `${p.x} ${p.y}`).join(" L ")}`;

  const heatmapData = Array.from({ length: 7 * 20 }, () => {
    const rand = Math.random();
    if (rand < 0.4) return 0;
    if (rand < 0.7) return 1;
    if (rand < 0.85) return 2;
    if (rand < 0.95) return 3;
    return 4;
  });

  const getHeatmapColor = (level: number) => {
    switch (level) {
      case 0:
        return "bg-zinc-950 border-zinc-900";
      case 1:
        return "bg-purple-950/40 border-purple-900/30 text-purple-400";
      case 2:
        return "bg-purple-900/40 border-purple-800/30 text-purple-300";
      case 3:
        return "bg-purple-550/40 border-purple-500/30 text-purple-200";
      case 4:
        return "bg-cyan-550/50 border-cyan-500/30 text-cyan-200";
      default:
        return "bg-zinc-950";
    }
  };

  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className="relative rounded-2xl bg-zinc-900 border border-zinc-850 p-6 flex flex-col justify-between h-72 hover:border-zinc-700 transition-colors duration-250"
    >
      <div className="flex justify-between items-center relative z-10">
        <div className="space-y-0.5">
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-zinc-400" />
            STUDY TIME
          </span>
          <h3 className="text-base font-bold text-white">Activity Log</h3>
        </div>

        <div className="flex bg-zinc-800 border border-zinc-750 rounded-lg p-0.5 relative">
          <button
            onClick={() => setActiveMode("chart")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer relative z-10 transition-colors duration-150 ${
              activeMode === "chart" ? "text-white bg-zinc-700" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Line
          </button>
          <button
            onClick={() => setActiveMode("heatmap")}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer relative z-10 transition-colors duration-150 ${
              activeMode === "heatmap" ? "text-white bg-zinc-700" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            Grid
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center min-h-[140px] mt-4 relative z-10">
        <AnimatePresence mode="wait">
          {activeMode === "chart" ? (
            <motion.div
              key="chart"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full flex flex-col justify-end"
            >
              <div className="flex-1 relative">
                <svg className="w-full h-[150px]" viewBox="0 0 400 160">
                  <line x1="30" y1="140" x2="360" y2="140" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <line x1="30" y1="85" x2="360" y2="85" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="30" y1="30" x2="360" y2="30" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

                  <motion.path
                    d={pathD}
                    fill="none"
                    stroke="#06b6d4"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6 }}
                  />

                  {points.map((p, idx) => (
                    <g key={idx}>
                      <motion.circle
                        cx={p.x}
                        cy={p.y}
                        r="4"
                        fill="#18181b"
                        stroke="#06b6d4"
                        strokeWidth="2.5"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + idx * 0.04 }}
                        className="cursor-pointer"
                      />
                      <text
                        x={p.x}
                        y={p.y - 10}
                        textAnchor="middle"
                        fill="#71717a"
                        fontSize="9"
                        fontWeight="bold"
                        className="opacity-0 hover:opacity-100 transition-opacity font-mono"
                      >
                        {p.hours}h
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              <div className="flex justify-between px-6 pt-1 text-[10px] text-zinc-500 font-mono font-semibold">
                {chartData.map((d, i) => (
                  <span key={i} className="w-10 text-center">
                    {d.label}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="heatmap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full flex flex-col justify-center"
            >
              <div className="flex gap-2.5 items-start">
                <div className="flex flex-col justify-between h-[84px] text-[9px] text-zinc-500 font-bold font-mono pt-1">
                  <span>M</span>
                  <span>W</span>
                  <span>F</span>
                </div>

                <div className="flex-1 grid grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto pb-2">
                  {heatmapData.map((level, idx) => (
                    <div
                      key={idx}
                      className={`w-[9px] h-[9px] rounded-sm border transition-colors duration-100 cursor-pointer ${getHeatmapColor(
                        level
                      )}`}
                      title={`Activity index: ${level}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center mt-3 text-[10px] text-zinc-500 font-mono">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-500" />
                  Synced: 12m ago
                </span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  <div className="w-[8px] h-[8px] rounded-sm bg-zinc-950" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-purple-950/40" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-purple-900/40" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-purple-550/40" />
                  <div className="w-[8px] h-[8px] rounded-sm bg-cyan-550/50" />
                  <span>More</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
