"use client";

import { useState, useEffect, useMemo } from "react";
import { Clock, ChevronRight, Check, X, Flag } from "lucide-react";
import TopBar from "@/components/TopBar";
import { SAMPLE_QUESTIONS, type MockQuestion } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const EXAM_DURATION = 60 * 60; // 60 minutes in seconds

export default function ExamPage() {
  const questions = useMemo(() => {
    const list: MockQuestion[] = [];
    for (let i = 0; i < 3; i++) {
      list.push(...SAMPLE_QUESTIONS);
    }
    return list.slice(0, 12);
  }, []);

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION);

  useEffect(() => {
    if (submitted) return;
    if (timeLeft <= 0) {
      setSubmitted(true);
      return;
    }
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, submitted]);

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const q = questions[current];

  const toggleOption = (label: string) => {
    if (submitted) return;
    setAnswers((prev) => {
      const cur = prev[current] || [];
      if (q.type === "single" || q.type === "judge") {
        return { ...prev, [current]: [label] };
      }
      return {
        ...prev,
        [current]: cur.includes(label) ? cur.filter((l) => l !== label) : [...cur, label],
      };
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const score = useMemo(() => {
    if (!submitted) return 0;
    let correct = 0;
    questions.forEach((qq, i) => {
      const ans = answers[i] || [];
      if (ans.length > 0 && qq.answer.every((a) => ans.includes(a)) && ans.every((a) => qq.answer.includes(a))) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  }, [submitted, answers, questions]);

  const correctNum = useMemo(() => {
    let c = 0;
    questions.forEach((qq, i) => {
      const ans = answers[i] || [];
      if (ans.length > 0 && qq.answer.every((a) => ans.includes(a)) && ans.every((a) => qq.answer.includes(a))) c++;
    });
    return c;
  }, [answers, questions]);

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50">
        <TopBar title="考试结果" />
        <div className="max-w-md mx-auto px-4 py-8 space-y-4">
          <div className="card text-center">
            <p className="text-sm text-slate-500">你的得分</p>
            <p className="text-5xl font-bold text-brand-600 mt-2">{score}</p>
            <p className="text-sm text-slate-400 mt-1">满分100分</p>
            <div className="mt-4 flex justify-around text-sm">
              <div>
                <p className="font-semibold text-brand-600">{correctNum}</p>
                <p className="text-slate-400">答对</p>
              </div>
              <div>
                <p className="font-semibold text-rose-500">{questions.length - correctNum}</p>
                <p className="text-slate-400">答错</p>
              </div>
              <div>
                <p className="font-semibold text-slate-700">{questions.length}</p>
                <p className="text-slate-400">总题</p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {questions.map((qq, i) => {
              const ans = answers[i] || [];
              const ok = ans.length > 0 && qq.answer.every((a) => ans.includes(a)) && ans.every((a) => qq.answer.includes(a));
              return (
                <div key={i} className={cn("card flex items-start gap-2", ok ? "border-brand-300" : "border-rose-300")}>
                  <span className={cn("chip", ok ? "bg-brand-100 text-brand-700" : "bg-rose-100 text-rose-700")}>
                    {ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    {ok ? "正确" : "错误"}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm text-slate-700 font-medium">{qq.stem}</p>
                    <p className="text-xs text-slate-400 mt-1">
                      你的答案：{ans.join("、") || "未答"} | 正确答案：{qq.answer.join("、")}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{qq.analysis}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const answeredCount = Object.values(answers).filter((v) => v.length > 0).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="模拟考试" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* timer */}
        <div className="flex items-center justify-between">
          <span className="chip bg-amber-100 text-amber-700">
            <Clock className="h-3 w-3" /> {fmtTime(timeLeft)}
          </span>
          <span className="text-sm text-slate-500">
            已答 {answeredCount}/{questions.length}
          </span>
        </div>

        {/* question */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <span className="chip bg-brand-100 text-brand-700">
              {q.type === "single" ? "单选" : q.type === "multiple" ? "多选" : "判断"}
            </span>
            <span className="text-sm text-slate-400">第 {current + 1} 题</span>
          </div>
          <p className="text-slate-900 font-medium leading-relaxed">{q.stem}</p>
        </div>

        {/* options */}
        <div className="space-y-2">
          {q.options.map((opt) => {
            const isSelected = (answers[current] || []).includes(opt.label);
            return (
              <button
                key={opt.label}
                onClick={() => toggleOption(opt.label)}
                className={cn(
                  "card flex items-center gap-3 w-full text-left active:scale-[0.98] transition",
                  isSelected ? "border-brand-500 bg-brand-50" : "border-slate-200 bg-white"
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full border text-sm font-medium shrink-0",
                    isSelected ? "border-brand-500 bg-brand-500 text-white" : "border-slate-300 text-slate-500"
                  )}
                >
                  {opt.label}
                </span>
                <span className="text-sm text-slate-700 flex-1">{opt.text}</span>
              </button>
            );
          })}
        </div>

        {/* nav */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            className="btn-ghost"
          >
            上一题
          </button>
          <button onClick={() => setShowCard(true)} className="btn-ghost">
            <Flag className="h-4 w-4" /> 答题卡
          </button>
          {current < questions.length - 1 ? (
            <button onClick={() => setCurrent((c) => c + 1)} className="btn-primary">
              下一题 <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn-primary bg-rose-600 hover:bg-rose-700">
              交卷
            </button>
          )}
        </div>
      </div>

      {/* answer sheet drawer */}
      {showCard && (
        <div className="fixed inset-0 z-50 flex items-end" onClick={() => setShowCard(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div
            className="relative w-full max-w-md mx-auto bg-white rounded-t-2xl p-4 pb-8 max-h-[60vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="section-title">答题卡</h3>
              <button onClick={() => setShowCard(false)} className="text-slate-400 text-sm">关闭</button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {questions.map((_, i) => {
                const answered = (answers[i] || []).length > 0;
                return (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrent(i);
                      setShowCard(false);
                    }}
                    className={cn(
                      "aspect-square rounded-lg flex items-center justify-center text-sm font-medium border transition",
                      i === current ? "border-brand-600 ring-2 ring-brand-300" : "border-slate-200",
                      answered ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-400"
                    )}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => {
                handleSubmit();
                setShowCard(false);
              }}
              className="btn-primary w-full mt-4 bg-rose-600 hover:bg-rose-700"
            >
              交卷
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
