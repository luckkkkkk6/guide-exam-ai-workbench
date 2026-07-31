"use client";

import { Menu } from "lucide-react";
import { useAppStore } from "@/store/app-store";

interface TopBarProps {
  title: string;
  right?: React.ReactNode;
}

export default function TopBar({ title, right }: TopBarProps) {
  const setDrawerOpen = useAppStore((s) => s.setDrawerOpen);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-slate-200/70 px-4 py-3">
      <button
        onClick={() => setDrawerOpen(true)}
        className="flex-shrink-0 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 transition"
      >
        <Menu size={22} />
      </button>
      <h1 className="flex-1 text-center text-base font-semibold text-slate-900">
        {title}
      </h1>
      <div className="flex-shrink-0 w-9 flex items-center justify-end">
        {right}
      </div>
    </header>
  );
}

export { TopBar };
