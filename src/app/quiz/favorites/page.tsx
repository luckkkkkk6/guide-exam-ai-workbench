"use client";

import { useState } from "react";
import { Star, ChevronRight } from "lucide-react";
import TopBar from "@/components/TopBar";
import { SAMPLE_QUESTIONS } from "@/lib/mock-data";

const FAVORITES = [
  { question: SAMPLE_QUESTIONS[0], favDate: "2025-07-20" },
  { question: SAMPLE_QUESTIONS[3], favDate: "2025-07-18" },
  { question: SAMPLE_QUESTIONS[2], favDate: "2025-07-15" },
];

export default function FavoritesPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="收藏题" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="section-title">我的收藏</h2>
            <p className="section-desc">共 {FAVORITES.length} 道收藏题</p>
          </div>
          <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
        </div>

        {FAVORITES.map((item, i) => {
          const key = `${item.question.id}-${i}`;
          const isOpen = expanded === key;
          return (
            <div key={key} className="card space-y-2">
              <button
                onClick={() => setExpanded(isOpen ? null : key)}
                className="flex items-start justify-between w-full text-left"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="chip bg-brand-100 text-brand-700">
                      {item.question.type === "single" ? "单选" : item.question.type === "multiple" ? "多选" : "判断"}
                    </span>
                    <span className="text-xs text-slate-400">{item.favDate}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-900 line-clamp-2">{item.question.stem}</p>
                </div>
                <ChevronRight className={`h-4 w-4 text-slate-400 shrink-0 transition ${isOpen ? "rotate-90" : ""}`} />
              </button>
              {isOpen && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  {item.question.options.map((opt) => {
                    const isAnswer = item.question.answer.includes(opt.label);
                    return (
                      <div
                        key={opt.label}
                        className={`text-sm flex items-center gap-2 ${isAnswer ? "text-brand-700 font-medium" : "text-slate-500"}`}
                      >
                        <span className="w-5">{opt.label}.</span> {opt.text}
                        {isAnswer && <Star className="h-3 w-3 fill-brand-600 text-brand-600" />}
                      </div>
                    );
                  })}
                  <p className="text-xs text-slate-500 pt-1">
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
