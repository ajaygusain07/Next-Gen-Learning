"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Award } from "lucide-react";

interface PeerStudent {
  rank: number;
  name: string;
  avatarText: string;
  xp: number;
  level: number;
  isCurrentUser?: boolean;
}

export default function LeaderboardCard() {
  const peers: PeerStudent[] = [
    { rank: 1, name: "Aria Thorne", avatarText: "AT", xp: 1890, level: 14 },
    { rank: 2, name: "Marcus Chen", avatarText: "MC", xp: 1650, level: 12 },
    { rank: 3, name: "Ajay Singh (You)", avatarText: "AS", xp: 1450, level: 11, isCurrentUser: true },
    { rank: 4, name: "Elara Vane", avatarText: "EV", xp: 1220, level: 9 },
  ];

  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className="relative rounded-2xl bg-zinc-900 border border-zinc-850 p-6 flex flex-col justify-between h-72 hover:border-zinc-700 transition-colors duration-250"
    >
      <div className="space-y-4 flex-1">
        <div className="flex justify-between items-center">
          <div className="space-y-0.5">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3 text-rose-400" />
              TOP STUDENTS
            </span>
            <h3 className="text-base font-bold text-white">Class Leaderboard</h3>
          </div>
          <Award className="w-4 h-4 text-zinc-500" />
        </div>

        <div className="space-y-2.5 mt-2">
          {peers.map((peer, idx) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-2 rounded-xl border ${
                peer.isCurrentUser
                  ? "bg-purple-950/20 border-purple-800/40"
                  : "bg-zinc-850 border-transparent hover:bg-zinc-800"
              } transition-colors duration-150`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-4 text-xs font-mono font-bold text-center ${
                  peer.rank === 1 ? "text-yellow-450" : "text-zinc-500"
                }`}>
                  {peer.rank}
                </span>

                <div className={`w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold border ${
                  peer.isCurrentUser ? "bg-purple-950/30 border-purple-800/50 text-purple-400" : "bg-zinc-800 border-zinc-750 text-zinc-400"
                }`}>
                  {peer.avatarText}
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-zinc-200">
                    {peer.name}
                  </span>
                  <span className="text-[9px] text-zinc-500 font-mono">Level {peer.level}</span>
                </div>
              </div>

              <span className="text-xs font-mono text-zinc-400">
                {peer.xp} XP
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
