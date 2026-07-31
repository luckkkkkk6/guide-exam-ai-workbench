"use client";

import { useAppStore } from "@/store/app-store";
import { daysUntil, formatDate } from "@/lib/utils";

export function Countdown() {
  const examDate = useAppStore((s) => s.examDate);
  const days = daysUntil(examDate);

  return (
    <div className="card bg-gradient-to-br from-brand-500 to-brand-700 text-white border-0 text-center py-6">
      <p className="text-sm text-brand-100 mb-2">距全国导游资格考试</p>
      <p className="text-4xl font-bold tracking-tight">
        <span className="text-5xl">{days}</span>
        <span className="text-2xl ml-1">天</span>
      </p>
      <p className="text-xs text-brand-200 mt-2">
        考试日期：{formatDate(examDate)}
      </p>
    </div>
  );
}
