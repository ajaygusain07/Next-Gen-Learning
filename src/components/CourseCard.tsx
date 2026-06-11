"use client";

import React from "react";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Course } from "@/lib/supabase";

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { title, progress, icon_name } = course;

  const IconComponent = (LucideIcons as any)[icon_name] || LucideIcons.BookOpen;

  const getThemeColors = () => {
    switch (icon_name.toLowerCase()) {
      case "atom":
        return {
          iconColor: "text-cyan-400 bg-cyan-950/30 border-cyan-800/30",
          progressBg: "bg-cyan-500",
        };
      case "sparkles":
        return {
          iconColor: "text-purple-400 bg-purple-950/30 border-purple-800/30",
          progressBg: "bg-purple-500",
        };
      case "cpu":
        return {
          iconColor: "text-emerald-400 bg-emerald-950/30 border-emerald-800/30",
          progressBg: "bg-emerald-500",
        };
      case "code2":
      case "code":
        return {
          iconColor: "text-rose-400 bg-rose-950/30 border-rose-800/30",
          progressBg: "bg-rose-500",
        };
      default:
        return {
          iconColor: "text-indigo-400 bg-indigo-950/30 border-indigo-800/30",
          progressBg: "bg-indigo-500",
        };
    }
  };

  const theme = getThemeColors();

  return (
    <motion.article
      whileHover={{ scale: 1.01, y: -2 }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
      }}
      className="group relative rounded-xl bg-zinc-900 border border-zinc-850 p-5 flex flex-col justify-between h-44 transition-colors duration-200 hover:border-zinc-700"
    >
      <div className="flex justify-between items-start">
        <div className={`p-2.5 rounded-lg border flex-shrink-0 ${theme.iconColor}`}>
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="px-2.5 py-1 bg-zinc-800 border border-zinc-700 rounded-md text-[10px] font-semibold text-zinc-400 font-mono">
          {progress}% Complete
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-base font-bold text-zinc-100 group-hover:text-white transition-colors duration-150 line-clamp-1">
          {title}
        </h3>

        <div className="space-y-1.5">
          <div className="w-full h-1.5 bg-zinc-850 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{
                type: "spring",
                stiffness: 60,
                damping: 12,
                delay: 0.15,
              }}
              className={`h-full rounded-full ${theme.progressBg}`}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-zinc-500 font-mono">
            <span>Status: Active</span>
            <span>{progress}/100 XP</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
