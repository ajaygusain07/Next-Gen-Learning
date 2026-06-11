"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Trophy, Calendar, Sparkles } from "lucide-react";

interface HeroCardProps {
  studentName?: string;
  streakDays?: number;
  xpPoints?: number;
}

export default function HeroCard({
  studentName = "Ajay Singh",
  streakDays = 7,
  xpPoints = 1450,
}: HeroCardProps) {
  const weekDays = [
    { day: "M", completed: true },
    { day: "T", completed: true },
    { day: "W", completed: true },
    { day: "T", completed: true },
    { day: "F", completed: true },
    { day: "S", completed: false },
    { day: "S", completed: false },
  ];

  return (
    <article className="relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 p-6 flex flex-col justify-between h-full hover:border-zinc-700 transition-colors duration-250">
      <div className="flex flex-col md:flex-row justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-800 border border-zinc-750 text-zinc-300 rounded-full text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
            <span>NextGen Academy</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white mt-1">
            Welcome back, <span className="text-purple-400">{studentName}</span>
          </h1>
          <p className="text-zinc-400 text-sm max-w-md">
            You are doing great! Complete today's course modules to keep your learning streak active and reach your weekly goal.
          </p>
        </div>

        <div className="flex gap-4 items-center self-start md:self-center">
          <div className="flex flex-col items-end">
            <span className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Total XP</span>
            <span className="text-xl font-bold text-white flex items-center gap-1.5 mt-0.5">
              <Trophy className="w-5 h-5 text-amber-450" />
              {xpPoints} XP
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end mt-8">
        <div className="flex items-center gap-4 bg-zinc-850 border border-zinc-800 rounded-xl p-4">
          <div className="relative flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center border border-zinc-700 cursor-pointer"
            >
              <Flame className="w-6 h-6 text-orange-500 fill-orange-500/10" />
            </motion.div>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold">Day Streak</span>
            <h3 className="text-lg font-bold text-white leading-none">
              {streakDays} Days
            </h3>
            <p className="text-xs text-zinc-500">Next milestone is 10 days.</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold flex items-center gap-1">
            <Calendar className="w-3 h-3 text-purple-400" />
            Weekly Tracker
          </span>
          <div className="flex justify-between items-center gap-2 bg-zinc-950/40 border border-zinc-850 rounded-xl p-2.5">
            {weekDays.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="text-[9px] text-zinc-500 font-bold">{day.day}</span>
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center border text-[9px] font-bold ${
                    day.completed
                      ? "bg-purple-500/10 border-purple-500/30 text-purple-400"
                      : "bg-[#18181b] border-zinc-800 text-zinc-600"
                  }`}
                >
                  {day.completed ? "✓" : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
