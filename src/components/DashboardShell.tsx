"use client";

import React, { useState } from "react";
import Sidebar from "./Sidebar";
import BentoGrid from "./BentoGrid";
import { Course } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Search,
  Award,
  BookOpen,
  Settings,
  ShieldCheck,
} from "lucide-react";

interface DashboardShellProps {
  courses: Course[];
  isDemoMode: boolean;
  dbError: string | null;
}

export default function DashboardShell({
  courses,
  isDemoMode,
  dbError,
}: DashboardShellProps) {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <BentoGrid
            courses={courses}
            isDemoMode={isDemoMode}
            dbError={dbError}
          />
        );
      case "courses":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Academic Courses</h2>
                <p className="text-zinc-400 text-sm">
                  Review and progress through your registered courses.
                </p>
              </div>
              <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl text-xs font-mono font-semibold">
                TOTAL COURSES: {courses.length}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="h-44">
                  <div className="h-full bg-[#0c0c10] border border-white/5 rounded-2xl p-5 lg:p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="flex justify-between items-start">
                      <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-zinc-500">
                        ID: {course.id.substring(0, 4)}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-4">{course.title}</h3>
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-400 font-mono">
                      <span>Progress: {course.progress}%</span>
                      <span>Level: High</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case "analytics":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-bold text-white">Learning Analytics</h2>
              <p className="text-zinc-400 text-sm">
                Track your study time, completed modules, and learning trends.
              </p>
            </div>
            
            <div className="bg-[#0c0c10] border border-white/5 rounded-3xl p-6 space-y-6 grainy-overlay">
              <h3 className="text-lg font-bold text-white">Performance Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <span className="text-[10px] text-zinc-500 font-mono font-bold tracking-widest block">STUDY TIME</span>
                  <div className="text-2xl font-black text-white">4.8 Hrs / Day</div>
                  <p className="text-xs text-zinc-400">Increased by 15% this week.</p>
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <span className="text-[10px] text-zinc-500 font-mono font-bold tracking-widest block">TASKS COMPLETED</span>
                  <div className="text-2xl font-black text-white">18 Modules</div>
                  <p className="text-xs text-zinc-400">92% average quiz score.</p>
                </div>
                <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl space-y-2">
                  <span className="text-[10px] text-zinc-500 font-mono font-bold tracking-widest block">NEXT TARGET</span>
                  <div className="text-2xl font-black text-white">React Specialist</div>
                  <p className="text-xs text-zinc-400">Requires 220 more XP.</p>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case "settings":
        return (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            <div className="border-b border-white/5 pb-4">
              <h2 className="text-2xl font-bold text-white">Settings</h2>
              <p className="text-zinc-400 text-sm">
                Manage your profile and database synchronization parameters.
              </p>
            </div>
            
            <div className="bg-[#0c0c10] border border-white/5 rounded-3xl p-6 space-y-6 grainy-overlay max-w-xl">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-purple-400" />
                Dashboard Settings
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Database Status</span>
                    <span className="text-xs text-zinc-400">Current active connection config</span>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    isDemoMode ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                  }`}>
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {isDemoMode ? "Demo Mode" : "Supabase Connected"}
                  </span>
                </div>

                <div className="flex justify-between items-center p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Sync Frequencies</span>
                    <span className="text-xs text-zinc-400">Database synchronization interval</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-zinc-400">Realtime (Server)</span>
                </div>

                <div className="flex justify-between items-center p-3.5 bg-white/[0.02] border border-white/5 rounded-xl">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">Email Notifications</span>
                    <span className="text-xs text-zinc-400">Receive weekly summaries and progress reports</span>
                  </div>
                  <button className="relative w-11 h-6 bg-purple-600 rounded-full p-0.5 transition-colors cursor-pointer">
                    <div className="w-5 h-5 bg-white rounded-full translate-x-5 shadow-sm" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#040406] text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden pb-24 md:pb-8">
        <header className="h-20 border-b border-white/5 px-6 lg:px-8 flex items-center justify-between bg-[#040406]/50 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-4 w-1/3">
            <div className="relative w-full hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs font-medium text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500/40 transition"
              />
            </div>
            <span className="md:hidden font-bold tracking-tight bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              NextGen Learn
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/5 rounded-xl text-xs font-medium text-zinc-300">
              <Award className="w-4 h-4 text-purple-400" />
              <span>Rank #1</span>
            </div>

            <button className="p-2 bg-white/5 border border-white/5 hover:bg-white/10 rounded-xl text-zinc-300 hover:text-white transition cursor-pointer relative">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-cyan-400 rounded-full" />
            </button>

            <div className="md:hidden w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 p-[1px]">
              <div className="w-full h-full bg-[#040406] rounded-lg flex items-center justify-center text-[10px] font-bold">
                AS
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderTabContent()}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}
