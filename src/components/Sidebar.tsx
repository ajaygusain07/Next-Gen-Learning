"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "courses", label: "My Courses", icon: BookOpen },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      <aside
        className={`hidden md:flex flex-col h-screen bg-[#08080c] border-r border-white/5 transition-all duration-300 relative ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="h-20 flex items-center px-6 justify-between border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400 flex-shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold tracking-tight bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent text-lg whitespace-nowrap"
              >
                NextGen Learn
              </motion.span>
            )}
          </div>
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 hover:bg-white/5 rounded-lg border border-white/5 text-zinc-400 hover:text-white transition cursor-pointer"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-2">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium relative transition-colors duration-200 cursor-pointer ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarHighlight"
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-xl"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                
                {isActive && (
                  <motion.div
                    layoutId="sidebarGlowLine"
                    className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-gradient-to-b from-purple-500 to-cyan-400 rounded-r-full"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                <div className={`relative z-10 flex-shrink-0 ${isActive ? "text-purple-400" : ""}`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative z-10 whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 space-y-4">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 p-[1px] flex-shrink-0">
              <div className="w-full h-full bg-[#08080c] rounded-xl flex items-center justify-center text-white font-bold text-sm">
                AS
              </div>
            </div>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col min-w-0"
              >
                <span className="text-sm font-semibold text-white truncate">Ajay Singh</span>
                <span className="text-xs text-zinc-500 truncate">Student</span>
              </motion.div>
            )}
          </div>
          
          {!isCollapsed && (
            <button
              onClick={() => alert("Signing out...")}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium text-zinc-500 hover:text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          )}
        </div>
      </aside>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#08080c]/90 backdrop-blur-xl border-t border-white/5 px-6 flex items-center justify-between z-50">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl relative cursor-pointer ${
                isActive ? "text-purple-400" : "text-zinc-500"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="mobileSidebarHighlight"
                  className="absolute inset-0 bg-purple-500/10 rounded-xl"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              <IconComponent className="w-5 h-5 relative z-10" />
              <span className="text-[10px] mt-1 font-medium scale-90 relative z-10">{item.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
