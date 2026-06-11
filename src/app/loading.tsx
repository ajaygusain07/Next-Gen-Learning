import React from "react";

export default function Loading() {
  return (
    <div className="flex min-h-screen bg-[#040406] text-white">
      <aside className="hidden md:flex flex-col w-20 lg:w-64 border-r border-white/5 bg-[#0d0d12]/40 p-4 space-y-8 animate-pulse">
        <div className="h-8 w-8 lg:w-32 bg-white/10 rounded-lg mx-auto lg:mx-0" />
        <div className="space-y-4 flex-1">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-10 w-full bg-white/5 rounded-lg" />
          ))}
        </div>
        <div className="h-10 w-full bg-white/5 rounded-lg" />
      </aside>

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto space-y-6">
        <header className="flex justify-between items-center animate-pulse border-b border-white/5 pb-4">
          <div>
            <div className="h-4 w-24 bg-white/5 rounded-md mb-2" />
            <div className="h-8 w-48 bg-white/10 rounded-md" />
          </div>
          <div className="h-10 w-10 bg-white/10 rounded-full" />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          <div className="col-span-1 md:col-span-2 lg:col-span-3 h-48 bg-white/5 border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="h-6 w-1/3 bg-white/10 rounded-md mb-2" />
              <div className="h-4 w-1/2 bg-white/5 rounded-md" />
            </div>
            <div className="flex gap-4">
              <div className="h-12 w-24 bg-white/5 rounded-lg" />
              <div className="h-12 w-24 bg-white/5 rounded-lg" />
            </div>
          </div>

          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div className="flex justify-between items-start">
                <div className="h-10 w-10 bg-white/10 rounded-xl" />
                <div className="h-6 w-12 bg-white/5 rounded-md" />
              </div>
              <div className="space-y-3">
                <div className="h-5 w-3/4 bg-white/10 rounded-md" />
                <div className="h-2 w-full bg-white/5 rounded-full" />
              </div>
            </div>
          ))}

          <div className="col-span-1 md:col-span-2 lg:col-span-2 h-64 bg-white/5 border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
            <div className="h-5 w-40 bg-white/10 rounded-md" />
            <div className="flex-1 flex items-end gap-2 mt-4">
              {[40, 60, 30, 80, 50, 90, 70, 45, 60, 75, 40, 85].map((h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${h}%` }}
                  className="flex-1 bg-white/5 rounded-t-sm"
                />
              ))}
            </div>
          </div>

          <div className="col-span-1 h-64 bg-white/5 border border-white/5 rounded-2xl p-6 flex flex-col justify-between">
            <div className="h-5 w-32 bg-white/10 rounded-md mb-4" />
            <div className="space-y-3 flex-1">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-8 w-8 bg-white/10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-1/2 bg-white/10 rounded-md" />
                    <div className="h-2 w-1/3 bg-white/5 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
