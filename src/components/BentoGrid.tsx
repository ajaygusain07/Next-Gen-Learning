"use strict";
"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import HeroCard from "./HeroCard";
import CourseCard from "./CourseCard";
import ActivityCard from "./ActivityCard";
import LeaderboardCard from "./LeaderboardCard";
import { Course } from "@/lib/supabase";
import { Sparkles, Terminal } from "lucide-react";

interface BentoGridProps {
  courses: Course[];
  isDemoMode: boolean;
  dbError: string | null;
}

export default function BentoGrid({ courses, isDemoMode, dbError }: BentoGridProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 25 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {isDemoMode && (
        <motion.div
          variants={cardVariants}
          className="flex items-center gap-3 p-4 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl text-xs font-semibold"
        >
          <div className="p-1 bg-amber-500/15 rounded-lg">
            <Terminal className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <span className="font-bold">Demo Mode:</span> {dbError || "Showing placeholder data. Set up Supabase keys in .env.local to load live data."}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
          variants={cardVariants}
          className="col-span-1 md:col-span-2 lg:col-span-3 min-h-[200px]"
        >
          <HeroCard studentName="Ajay Singh" streakDays={7} xpPoints={1450} />
        </motion.div>

        {courses.map((course) => (
          <motion.div key={course.id} variants={cardVariants}>
            <CourseCard course={course} />
          </motion.div>
        ))}

        <motion.div
          variants={cardVariants}
          className="col-span-1 md:col-span-2 lg:col-span-2"
        >
          <ActivityCard />
        </motion.div>

        <motion.div variants={cardVariants} className="col-span-1">
          <LeaderboardCard />
        </motion.div>
      </div>
    </motion.section>
  );
}
