"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Star, Check, X, ChevronRight, RotateCcw } from "lucide-react";
import TopBar from "@/components/TopBar";
import { SAMPLE_QUESTIONS, type MockQuestion } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function PracticeClient() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "random";

  const questions = useMemo(() => {
    if (mode === "random") {
      return [...SAMPLE_QUESTIONS].sort(() => Math.random() - 0.5);
    }
    return SAMPLE_QUESTIONS;
  }, [mode]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const q: MockQuestion = questions[index];

  const toggleOption = (label: string) => {
    if (submitted) return;
    if (q.type === "single" || q.type === "judge") {
      setSelected([label]);
    } else {
      setSelected((prev) =>
        prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
      );
    }
  };

  const isCorrect = useMemo(() => {
    if (selected.length === 0) return false;
    return q.answer.every((a) => selected.includes(a)) && selected.every((s) => q.answer.includes(s));
  }, [selected, q]);

  const handleSubmit = () => {
    if (selected.length === 0) return;
    setSubmitted(true);
    if (isCorrect) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected([]);
    setSubmitted(false);
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected([]);
    setSubmitted(false);
    setCorrectCount(0);
    setFinished(false);
  };

  const toggleFavorite = () => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(q.id)) next.delete(q.id);
      else next.add(q.id);
      return next;
    });
  };

  if (finished) {
    const rate = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="min-h-screen bg-slate-50">
        <TopBar title="练习结算" />
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="card text-center">
            <div className="text-5xl font-bold text-brand-600">{rate}%</div>
            <p className="text-sm text-slate-500 mt-2">正确率</p>
            <div className="mt-4 flex justify-around text-sm">
              <div>
                <p className="font-semibold text-slate-900">{correctCount}</p>
                <p className="text-slate-400">答对</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{questions.length - correctCount}</p>
                <p className="text-slate-400">答错</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">{questions.length}</p>
                <p className="text-slate-400">总题数</p>
              </div>
            </div>
            <button onClick={handleRestart} className="btn-primary mt-6 w-full">
              <RotateCcw className="h-4 w-4" /> 再来一组
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="练习中" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* progress */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">
            第 <span className="font-bold text-slate-900">{index + 1}</span> / {questions.length} 题
          </span>
          <span className="text-slate-500">
            已对 <span className="font-bold text-brand-600">{correctCount}</span> 题
          </span>
        </div>
        <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-500 transition-all"
            style={{ width: `${((index + (submitted ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>

        {/* question */}
        <div className="card space-y-3">
          <div className="flex items-center justify-between">
            <span className="chip bg-brand-100 text-brand-700">
              {q.type === "single" ? "单选" : q.type === "multiple" ? "多选" : "判断"}
            </span>
            <button onClick={toggleFavorite} className="p-1">
              <Star
                className={cn("h-5 w-5", favorites.has(q.id) ? "fill-amber-400 text-amber-400" : "text-slate-300")}
              />
            </button>
          </div>
          <p className="text-slate-900 font-medium leading-relaxed">{q.stem}</p>
        </div>

        {/* options */}
        <div className="space-y-2">
          {q.options.map((opt) => {
            const isSelected = selected.includes(opt.label);
            const isAnswer = q.answer.includes(opt.label);
            let style = "border-slate-200 bg-white";
            if (submitted) {
              if (isAnswer) style = "border-brand-500 bg-brand-50";
              else if (isSelected) style = "border-rose-400 bg-rose-50";
            } else if (isSelected) {
              style = "border-brand-500 bg-brand-50";
            }
            return (
              <button
                key={opt.label}
                onClick={() => toggleOption(opt.label)}
                className={cn("card flex items-center gap-3 w-full text-left active:scale-[0.98] transition", style)}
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
                {submitted && isAnswer && <Check className="h-4 w-4 text-brand-600" />}
                {submitted && isSelected && !isAnswer && <X className="h-4 w-4 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {/* analysis */}
        {submitted && (
          <div className="card space-y-2">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <span className="chip bg-brand-100 text-brand-700"><Check className="h-3 w-3" /> 回答正确</span>
              ) : (
                <span className="chip bg-rose-100 text-rose-700"><X className="h-3 w-3" /> 回答错误</span>
              )}
              <span className="text-xs text-slate-400">
                正确答案：{q.answer.join("、")}
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{q.analysis}</p>
          </div>
        )}

        {/* actions */}
        <div className="flex gap-3">
          {!submitted ? (
            <button onClick={handleSubmit} disabled={selected.length === 0} className="btn-primary flex-1">
              提交答案
            </button>
          ) : (
            <button onClick={handleNext} className="btn-primary flex-1">
              下一题 <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
