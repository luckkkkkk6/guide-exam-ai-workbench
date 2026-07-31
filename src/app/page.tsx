"use client";

import Link from "next/link";
import {
  BookOpen,
  FileQuestion,
  CalendarCheck,
  Mic,
  Clock,
  BookCheck,
  Target,
  Flame,
  TrendingUp,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Countdown } from "@/components/Countdown";
import { StatCard } from "@/components/StatCard";
import { TaskList } from "@/components/TaskList";
import { getDailyEncouragement } from "@/lib/encouragements";
import { useAppStore } from "@/store/app-store";

export default function HomePage() {
  const stats = useAppStore((s) => s.stats);
  const encouragement = getDailyEncouragement();

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-20">
      <TopBar title="首页" />

      <div className="px-4 pt-4 space-y-4">
        {/* 倒计时 */}
        <Countdown />

        {/* 每日鼓励语 */}
        <div className="card bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200/50">
          <p className="text-sm text-amber-800 leading-relaxed">
            {encouragement}
          </p>
        </div>

        {/* 今日学习任务（可编辑） */}
        <TaskList />

        {/* 学习数据统计 */}
        <div>
          <h2 className="section-title mb-2">学习数据</h2>
          <div className="grid grid-cols-2 gap-3">
            <StatCard
              label="累计学习"
              value={stats.totalMinutes}
              unit="分钟"
              icon={<Clock size={16} />}
              accentColor="bg-blue-100 text-blue-600"
            />
            <StatCard
              label="已完成章节"
              value={stats.completedChapters}
              unit="个"
              icon={<BookCheck size={16} />}
              accentColor="bg-green-100 text-green-600"
            />
            <StatCard
              label="已刷题量"
              value={stats.questionCount}
              unit="道"
              icon={<FileQuestion size={16} />}
              accentColor="bg-purple-100 text-purple-600"
            />
            <StatCard
              label="正确率"
              value={`${Math.round(stats.correctRate * 100)}%`}
              icon={<Target size={16} />}
              accentColor="bg-orange-100 text-orange-600"
            />
            <StatCard
              label="连续学习"
              value={stats.streakDays}
              unit="天"
              icon={<Flame size={16} />}
              accentColor="bg-red-100 text-red-600"
            />
            <StatCard
              label="学习进度"
              value="45%"
              icon={<TrendingUp size={16} />}
              accentColor="bg-brand-100 text-brand-600"
            >
              <div className="mt-1 w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-500 rounded-full transition-all"
                  style={{ width: "45%" }}
                />
              </div>
            </StatCard>
          </div>
        </div>

        {/* 快捷入口 */}
        <div>
          <h2 className="section-title mb-2">快捷入口</h2>
          <div className="flex justify-around py-2">
            {[
              { label: "笔试", icon: BookOpen, href: "/study/law", color: "bg-blue-100 text-blue-600" },
              { label: "题库", icon: FileQuestion, href: "/quiz", color: "bg-purple-100 text-purple-600" },
              { label: "计划", icon: CalendarCheck, href: "/plan", color: "bg-green-100 text-green-600" },
              { label: "面试", icon: Mic, href: "/interview", color: "bg-orange-100 text-orange-600" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex flex-col items-center gap-1.5"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${item.color} transition active:scale-90`}
                >
                  <item.icon size={22} />
                </div>
                <span className="text-xs text-slate-600">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
