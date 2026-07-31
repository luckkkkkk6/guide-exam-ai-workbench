"use client";

import { useState } from "react";
import { Clock, BookOpen, CheckCheck, TrendingUp, Flame, Target } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";
import TopBar from "@/components/TopBar";
import StatCard from "@/components/StatCard";
import { useAppStore } from "@/store/app-store";
import { TEXTBOOKS, CHAPTERS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const WEEK_DATA = [
  { day: "周一", minutes: 45 },
  { day: "周二", minutes: 60 },
  { day: "周三", minutes: 30 },
  { day: "周四", minutes: 90 },
  { day: "周五", minutes: 75 },
  { day: "周六", minutes: 120 },
  { day: "周日", minutes: 100 },
];

const SUBJECT_RATES = [
  { subject: "法律法规", rate: 72, color: "#f43f5e" },
  { subject: "导游业务", rate: 85, color: "#0ea5e9" },
  { subject: "全国基础", rate: 68, color: "#f59e0b" },
  { subject: "地方基础", rate: 79, color: "#10b981" },
];

const HEAT_LEVELS = [
  { color: "bg-slate-100", label: "0-25%" },
  { color: "bg-brand-200", label: "26-50%" },
  { color: "bg-brand-400", label: "51-75%" },
  { color: "bg-brand-600", label: "76-100%" },
];

export default function StatsPage() {
  const { stats } = useAppStore();
  const [activeTab, setActiveTab] = useState<"week" | "subjects" | "heatmap">("week");

  const totalWeek = WEEK_DATA.reduce((s, d) => s + d.minutes, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="学习数据" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* key metrics */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="累计时长" value={Math.floor(stats.totalMinutes / 60)} unit="h" icon={<Clock size={16} />} accentColor="text-brand-600" />
          <StatCard label="已完成章节" value={stats.completedChapters} unit="" icon={<BookOpen size={16} />} accentColor="text-sky-600" />
          <StatCard label="刷题数" value={stats.questionCount} unit="" icon={<CheckCheck size={16} />} accentColor="text-amber-600" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <StatCard label="正确率" value={Math.round(stats.correctRate * 100)} unit="%" icon={<TrendingUp size={16} />} accentColor="text-rose-600" />
          <StatCard label="连续天数" value={stats.streakDays} unit="天" icon={<Flame size={16} />} accentColor="text-orange-600" />
          <StatCard label="进度" value={Math.round((stats.completedChapters / 32) * 100)} unit="%" icon={<Target size={16} />} accentColor="text-violet-600" />
        </div>

        {/* tabs */}
        <div className="flex gap-2">
          {([
            { key: "week", label: "近7天" },
            { key: "subjects", label: "科目正确率" },
            { key: "heatmap", label: "章节热力" },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "flex-1 rounded-xl border py-2 text-sm font-medium transition",
                activeTab === tab.key
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-slate-200 bg-white text-slate-500"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* chart area */}
        {activeTab === "week" && (
          <div className="card">
            <div className="flex items-center justify-between mb-2">
              <h3 className="section-title">近7天学习时长</h3>
              <span className="text-xs text-slate-400">共 {Math.floor(totalWeek / 60)}h {totalWeek % 60}m</span>
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={WEEK_DATA}>
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
                    {WEEK_DATA.map((_, i) => (
                      <Cell key={i} fill="#16a34a" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "subjects" && (
          <div className="card space-y-4">
            <h3 className="section-title">各科目正确率</h3>
            {SUBJECT_RATES.map((s) => (
              <div key={s.subject}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700">{s.subject}</span>
                  <span className="text-sm font-bold text-slate-900">{s.rate}%</span>
                </div>
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${s.rate}%`, backgroundColor: s.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "heatmap" && (
          <div className="card">
            <h3 className="section-title">章节完成度</h3>
            <div className="flex items-center gap-1.5 mb-3 flex-wrap">
              <span className="text-xs text-slate-400 mr-1">完成度：</span>
              {HEAT_LEVELS.map((h) => (
                <div key={h.label} className="flex items-center gap-1">
                  <span className={`h-3 w-3 rounded-sm ${h.color}`} />
                  <span className="text-xs text-slate-400">{h.label}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {TEXTBOOKS.map((tb) => {
                const chs = CHAPTERS.filter((c) => c.textbookCode === tb.code);
                return (
                  <div key={tb.code}>
                    <p className="text-xs font-medium text-slate-500 mb-1">{tb.name}</p>
                    <div className="grid grid-cols-8 gap-1">
                      {chs.map((ch, i) => {
                        const level = Math.floor(Math.random() * 4);
                        return (
                          <div
                            key={ch.id}
                            className={cn(
                              "aspect-square rounded-sm flex items-center justify-center text-[10px] text-white/80",
                              HEAT_LEVELS[level].color
                            )}
                            title={`${ch.number} ${ch.title}`}
                          >
                            {i + 1}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
