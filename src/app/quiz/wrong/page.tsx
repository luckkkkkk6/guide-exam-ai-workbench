"use client";

import { useState } from "react";
import { AlertCircle, ChevronRight, Target } from "lucide-react";
import Link from "next/link";
import TopBar from "@/components/TopBar";
import { SAMPLE_QUESTIONS } from "@/lib/mock-data";

const WRONG_QUESTIONS = [
  { question: SAMPLE_QUESTIONS[0], wrongCount: 3, reason: "记忆不牢" },
  { question: SAMPLE_QUESTIONS[1], wrongCount: 2, reason: "概念混淆" },
  { question: SAMPLE_QUESTIONS[2], wrongCount: 1, reason: "审题不清" },
];

const WEAK_AREAS = [
  { chapter: "法律法规·第三章", desc: "高频出错", rate: "42%" },
  { chapter: "导游业务·第四章", desc: "概念混淆", rate: "55%" },
];

export default function WrongPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="错题本" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* AI analysis */}
        <div className="card bg-gradient-to-br from-brand-50 to-white">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="h-4 w-4 text-brand-600" />
            <h3 className="section-title">AI薄弱分析</h3>
          </div>
          <p className="text-xs text-slate-500 mb-3">基于近期错题记录，以下章节需重点复习</p>
          <div className="space-y-2">
            {WEAK_AREAS.map((w) => (
              <div key={w.chapter} className="flex items-center justify-between bg-white rounded-xl p-3 border border-slate-100">
                <div>
                  <p className="text-sm font-medium text-slate-900">{w.chapter}</p>
                  <p className="text-xs text-slate-400">{w.desc}，正确率 {w.rate}</p>
                </div>
                <Link href="/quiz/practice?mode=chapter" className="btn-ghost text-xs px-3 py-1.5">
                  <Target className="h-3 w-3" /> 去复习
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* wrong question list */}
        <div>
          <h3 className="section-title">错题列表</h3>
          <p className="section-desc">共 {WRONG_QUESTIONS.length} 道错题</p>
        </div>
        {WRONG_QUESTIONS.map((item, i) => {
          const key = `${item.question.id}-${i}`;
          const isOpen = expanded === key;
          return (
            <div key={key} className="card space-y-2">
              <button
                onClick={() => setExpanded(isOpen ? null : key)}
                className="flex items-start justify-between w-full text-left"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900 line-clamp-2">{item.question.stem}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="chip bg-rose-100 text-rose-700">错 {item.wrongCount} 次</span>
                    <span className="chip bg-amber-100 text-amber-700">{item.reason}</span>
                  </div>
                </div>
                <ChevronRight className={`h-4 w-4 text-slate-400 shrink-0 transition ${isOpen ? "rotate-90" : ""}`} />
              </button>
              {isOpen && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <p className="text-xs text-slate-500">
                    <span className="font-medium text-slate-700">正确答案：</span>
                    {item.question.answer.join("、")}
                  </p>
                  <p className="text-xs text-slate-500">
                    <span className="font-medium text-slate-700">解析：</span>
                    {item.question.analysis}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
