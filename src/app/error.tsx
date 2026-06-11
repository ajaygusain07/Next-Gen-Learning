"use strict";
"use client";

import React, { useEffect } from "react";
import { AlertCircle, RotateCcw, Home } from "lucide-react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Dashboard error caught by boundary:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen bg-[#040406] text-white items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#0d0d12] border border-red-500/20 rounded-2xl p-6 relative overflow-hidden shadow-2xl shadow-red-950/20">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-red-500/10 rounded-full blur-3xl" />
        
        <div className="relative flex flex-col items-center text-center space-y-4">
          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400">
            <AlertCircle className="w-10 h-10" />
          </div>
          
          <h2 className="text-xl font-bold tracking-tight">Something went wrong</h2>
          
          <p className="text-sm text-zinc-400 leading-relaxed">
            There was an unexpected error while loading the dashboard components.
          </p>

          {error.message && (
            <div className="w-full bg-black/40 border border-white/5 rounded-xl p-3 text-left">
              <span className="text-[10px] uppercase font-mono tracking-widest text-zinc-500 block mb-1">
                Error Details
              </span>
              <code className="text-xs text-red-300 font-mono break-all">{error.message}</code>
            </div>
          )}

          <div className="flex w-full gap-3 pt-2">
            <button
              onClick={() => reset()}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded-xl transition duration-200 cursor-pointer shadow-lg shadow-red-600/10"
            >
              <RotateCcw className="w-4 h-4" />
              Try again
            </button>
            
            <a
              href="/"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-zinc-300 text-sm font-medium rounded-xl border border-white/5 transition duration-200"
            >
              <Home className="w-4 h-4" />
              Go Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
