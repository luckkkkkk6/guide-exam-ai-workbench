"use client";

import Link from "next/link";
import { BookMarked, Mic, ChevronRight } from "lucide-react";
import TopBar from "@/components/TopBar";

export default function InterviewPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="面试训练" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-5">
        <div>
          <h2 className="section-title">面试备考</h2>
          <p className="section-desc">导游词背诵 + 模拟面试，双管齐下</p>
        </div>

        <Link href="/scripts" className="card flex items-center gap-4 active:scale-95 transition">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-600">
            <BookMarked className="h-7 w-7" />
          </span>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">导游词库</h3>
            <p className="text-xs text-slate-500 mt-0.5">各地景点标准导游词，背诵重点与讲解结构</p>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </Link>

        <Link href="/interview/sim" className="card flex items-center gap-4 active:scale-95 transition">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <Mic className="h-7 w-7" />
          </span>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900">AI模拟面试</h3>
            <p className="text-xs text-slate-500 mt-0.5">AI考官实时提问，模拟真实面试场景</p>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-400" />
        </Link>
      </div>
    </div>
  );
}
