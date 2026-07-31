"use client";

import Link from "next/link";
import { Shuffle, Target, FileText, AlertCircle, Star } from "lucide-react";
import TopBar from "@/components/TopBar";

const MODES = [
  {
    icon: Shuffle,
    name: "随机练习",
    desc: "随机抽题，全面复习",
    href: "/quiz/practice?mode=random",
    color: "text-brand-600 bg-brand-50",
  },
  {
    icon: Target,
    name: "专项练习",
    desc: "按科目章节强化",
    href: "/quiz/practice?mode=chapter",
    color: "text-sky-600 bg-sky-50",
  },
  {
    icon: FileText,
    name: "模拟考试",
    desc: "限时模考，仿真演练",
    href: "/quiz/exam",
    color: "text-amber-600 bg-amber-50",
  },
  {
    icon: AlertCircle,
    name: "高频错题",
    desc: "针对薄弱点攻坚",
    href: "/quiz/wrong",
    color: "text-rose-600 bg-rose-50",
  },
  {
    icon: Star,
    name: "收藏题",
    desc: "回顾收藏好题",
    href: "/quiz/favorites",
    color: "text-violet-600 bg-violet-50",
  },
];

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="AI题库" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-5">
        <div>
          <h2 className="section-title">练习模式</h2>
          <p className="section-desc">选择适合你的刷题方式</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {MODES.map((m) => {
            const Icon = m.icon;
            return (
              <Link
                key={m.name}
                href={m.href}
                className="card flex flex-col items-start gap-2 active:scale-95 transition"
              >
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${m.color}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-semibold text-slate-900 text-sm">{m.name}</span>
                <span className="text-xs text-slate-500">{m.desc}</span>
              </Link>
            );
          })}
        </div>

        <div className="card">
          <h3 className="section-title">今日数据</h3>
          <div className="mt-3 flex items-center justify-around">
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-600">24</p>
              <p className="text-xs text-slate-500 mt-0.5">已刷题数</p>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-600">83%</p>
              <p className="text-xs text-slate-500 mt-0.5">正确率</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
