"use client";

import { useState } from "react";
import { Sparkles, Book, Dumbbell, Brain, Mic, Loader2, Calendar, Clock } from "lucide-react";
import TopBar from "@/components/TopBar";
import { cn, daysUntil } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

type PlanType = "90" | "60" | "30";

interface DayTask {
  day: number;
  phase: string;
  tasks: { type: "study" | "practice" | "recite" | "interview"; title: string; duration: number }[];
}

const PHASE_MAP: Record<PlanType, { phases: { name: string; range: string; color: string }[] }> = {
  "90": {
    phases: [
      { name: "基础阶段", range: "第1-45天", color: "bg-brand-100 text-brand-700" },
      { name: "强化阶段", range: "第46-75天", color: "bg-sky-100 text-sky-700" },
      { name: "冲刺阶段", range: "第76-90天", color: "bg-rose-100 text-rose-700" },
    ],
  },
  "60": {
    phases: [
      { name: "基础阶段", range: "第1-30天", color: "bg-brand-100 text-brand-700" },
      { name: "强化阶段", range: "第31-45天", color: "bg-sky-100 text-sky-700" },
      { name: "冲刺阶段", range: "第46-60天", color: "bg-rose-100 text-rose-700" },
    ],
  },
  "30": {
    phases: [
      { name: "强化阶段", range: "第1-15天", color: "bg-sky-100 text-sky-700" },
      { name: "冲刺阶段", range: "第16-25天", color: "bg-rose-100 text-rose-700" },
      { name: "考前冲刺", range: "第26-30天", color: "bg-amber-100 text-amber-700" },
    ],
  },
};

const TASK_ICON = { study: Book, practice: Dumbbell, recite: Brain, interview: Mic };

function generatePlan(planType: PlanType): DayTask[] {
  const days = planType === "90" ? 7 : planType === "60" ? 7 : 7;
  const tasks: DayTask[] = [];
  const templates: DayTask["tasks"] = [
    { type: "study", title: "政策与法律法规·第一章", duration: 45 },
    { type: "practice", title: "法律法规·单选题练习", duration: 20 },
    { type: "recite", title: "导游词背诵·故宫", duration: 15 },
    { type: "interview", title: "面试模拟·自我介绍", duration: 10 },
  ];
  for (let i = 0; i < days; i++) {
    tasks.push({
      day: i + 1,
      phase: i < 3 ? "基础阶段" : i < 5 ? "强化阶段" : "冲刺阶段",
      tasks: templates.map((t) => ({ ...t, title: t.title + `（第${i + 1}天）` })),
    });
  }
  return tasks;
}

export default function PlanPage() {
  const { examDate } = useAppStore();
  const [planType, setPlanType] = useState<PlanType>("90");
  const [examDateInput, setExamDateInput] = useState(examDate);
  const [dailyTime, setDailyTime] = useState("90");
  const [base, setBase] = useState("零基础");
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<DayTask[] | null>(null);

  const remaining = daysUntil(examDateInput);

  const handleGenerate = () => {
    setLoading(true);
    setPlan(null);
    setTimeout(() => {
      setPlan(generatePlan(planType));
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="学习计划" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-5">
        {/* exam countdown */}
        <div className="card bg-gradient-to-br from-brand-500 to-brand-700 text-white">
          <p className="text-sm opacity-90">距离考试还有</p>
          <p className="text-4xl font-bold mt-1">{remaining} <span className="text-lg">天</span></p>
          <p className="text-xs opacity-75 mt-2">考试日期：{examDateInput}</p>
        </div>

        {/* plan type tabs */}
        <div>
          <h3 className="section-title mb-2">选择计划类型</h3>
          <div className="flex gap-2">
            {(["90", "60", "30"] as PlanType[]).map((t) => (
              <button
                key={t}
                onClick={() => setPlanType(t)}
                className={cn(
                  "flex-1 rounded-xl border py-2.5 text-sm font-medium transition",
                  planType === t
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-slate-200 bg-white text-slate-500"
                )}
              >
                {t}天{t === "90" ? "计划" : t === "60" ? "计划" : "冲刺"}
              </button>
            ))}
          </div>
        </div>

        {/* form */}
        <div className="card space-y-3">
          <div>
            <label className="text-sm text-slate-700 font-medium flex items-center gap-1 mb-1.5">
              <Calendar className="h-4 w-4" /> 考试日期
            </label>
            <input
              type="date"
              value={examDateInput}
              onChange={(e) => setExamDateInput(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="text-sm text-slate-700 font-medium flex items-center gap-1 mb-1.5">
              <Clock className="h-4 w-4" /> 每日学习时间（分钟）
            </label>
            <input
              type="number"
              value={dailyTime}
              onChange={(e) => setDailyTime(e.target.value)}
              className="input"
              min={30}
              max={480}
            />
          </div>
          <div>
            <label className="text-sm text-slate-700 font-medium block mb-1.5">当前基础</label>
            <select value={base} onChange={(e) => setBase(e.target.value)} className="input">
              <option value="零基础">零基础</option>
              <option value="有基础">有基础</option>
              <option value="熟练">熟练</option>
            </select>
          </div>
        </div>

        <button onClick={handleGenerate} disabled={loading} className="btn-primary w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? "AI正在生成..." : "AI生成计划"}
        </button>

        {/* result */}
        {loading && (
          <div className="card text-center py-8 text-slate-400 text-sm">
            <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
            AI正在分析你的情况并生成个性化计划...
          </div>
        )}

        {plan && !loading && (
          <div className="space-y-4">
            {/* phases */}
            <div className="card">
              <h3 className="section-title">阶段划分</h3>
              <div className="mt-3 space-y-2">
                {PHASE_MAP[planType].phases.map((p) => (
                  <div key={p.name} className="flex items-center justify-between">
                    <span className={`chip ${p.color}`}>{p.name}</span>
                    <span className="text-xs text-slate-400">{p.range}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* daily tasks */}
            <div>
              <h3 className="section-title">每日任务（示例前7天）</h3>
              <p className="section-desc">每日学习{dailyTime}分钟 · 基础：{base}</p>
            </div>
            {plan.map((day) => (
              <div key={day.day} className="card space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-900">第 {day.day} 天</span>
                  <span className="chip bg-slate-100 text-slate-600">{day.phase}</span>
                </div>
                <div className="space-y-1.5">
                  {day.tasks.map((task, i) => {
                    const Icon = TASK_ICON[task.type];
                    return (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Icon className="h-4 w-4 text-brand-500 shrink-0" />
                        <span className="text-slate-700 flex-1">{task.title}</span>
                        <span className="text-xs text-slate-400">{task.duration}min</span>
                      </div>
                    );
                  })}
                </div>
                <div className="text-xs text-slate-400 pt-1 border-t border-slate-50">
                  合计 {day.tasks.reduce((s, t) => s + t.duration, 0)} 分钟
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
