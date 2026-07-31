"use client";

import { useState } from "react";
import {
  BookMarked,
  ChevronRight,
  ChevronDown,
  FileText,
  Upload,
  Brain,
  Award,
  Book,
  Sparkles,
} from "lucide-react";
import TopBar from "@/components/TopBar";
import { TEXTBOOKS, CHAPTERS, type SubjectCode } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface KnowledgeCard {
  id: string;
  title: string;
  source: "personal" | "exam" | "textbook" | "ai";
  summary: string;
}

const PRIORITY: Record<KnowledgeCard["source"], { label: string; color: string; icon: typeof Book }> = {
  personal: { label: "个人笔记", color: "bg-violet-100 text-violet-700", icon: FileText },
  exam: { label: "真题", color: "bg-rose-100 text-rose-700", icon: Award },
  textbook: { label: "教材", color: "bg-sky-100 text-sky-700", icon: Book },
  ai: { label: "AI扩展", color: "bg-brand-100 text-brand-700", icon: Sparkles },
};

const KNOWLEDGE_CARDS: KnowledgeCard[] = [
  { id: "k1", title: "旅游法第35条详解", source: "exam", summary: "禁止强制购物条款的完整解读与案例分析。" },
  { id: "k2", title: "导游词背诵技巧总结", source: "personal", summary: "个人总结的导游词分段背诵法与口诀。" },
  { id: "k3", title: "中国四大佛教名山", source: "textbook", summary: "五台山、峨眉山、普陀山、九华山的地理位置与道场。" },
  { id: "k4", title: "应急处理思维导图", source: "ai", summary: "AI生成的旅游突发场景应急处理决策树。" },
];

export default function KnowledgePage() {
  const [expandedTextbook, setExpandedTextbook] = useState<SubjectCode | null>(null);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="知识整理中心" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-5">
        {/* priority info */}
        <div className="card bg-gradient-to-br from-slate-50 to-white">
          <h3 className="section-title">知识来源优先级</h3>
          <p className="section-desc mb-3">AI整理时按以下顺序采信</p>
          <div className="space-y-1.5">
            {(["personal", "exam", "textbook", "ai"] as const).map((src, i) => {
              const info = PRIORITY[src];
              const Icon = info.icon;
              return (
                <div key={src} className="flex items-center gap-2 text-sm">
                  <span className="text-slate-400 w-4">{i + 1}</span>
                  <span className={`chip ${info.color}`}>
                    <Icon className="h-3 w-3" /> {info.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* import button */}
        <button className="btn-ghost w-full border-dashed border-2 border-brand-300 text-brand-600 bg-brand-50/50">
          <Upload className="h-4 w-4" /> 导入个人笔记
        </button>

        {/* knowledge tree */}
        <div>
          <h3 className="section-title mb-2">知识库结构</h3>
          <div className="space-y-1">
            {TEXTBOOKS.map((tb) => {
              const chs = CHAPTERS.filter((c) => c.textbookCode === tb.code);
              const isOpen = expandedTextbook === tb.code;
              return (
                <div key={tb.code} className="card">
                  <button
                    onClick={() => setExpandedTextbook(isOpen ? null : tb.code)}
                    className="flex items-center gap-2 w-full text-left"
                  >
                    <span className="text-lg">{tb.icon}</span>
                    <span className="text-sm font-medium text-slate-900 flex-1">{tb.name}</span>
                    <span className="text-xs text-slate-400">{chs.length}章</span>
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="mt-2 ml-6 space-y-1 border-l border-slate-200 pl-3">
                      {chs.map((ch) => {
                        const chOpen = expandedChapter === ch.id;
                        return (
                          <div key={ch.id}>
                            <button
                              onClick={() => setExpandedChapter(chOpen ? null : ch.id)}
                              className="flex items-center gap-2 w-full text-left py-1"
                            >
                              <span className="text-xs text-slate-400">{ch.number}</span>
                              <span className="text-sm text-slate-700 flex-1">{ch.title}</span>
                              {chOpen ? (
                                <ChevronDown className="h-3 w-3 text-slate-400" />
                              ) : (
                                <ChevronRight className="h-3 w-3 text-slate-400" />
                              )}
                            </button>
                            {chOpen && (
                              <ul className="ml-4 space-y-1 py-1">
                                {ch.sections.map((sec) => (
                                  <li key={sec} className="flex items-center gap-1.5 text-xs text-slate-500">
                                    <span className="h-1 w-1 rounded-full bg-slate-300" />
                                    {sec}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* knowledge cards */}
        <div>
          <h3 className="section-title mb-2">知识卡片</h3>
          <div className="space-y-2">
            {KNOWLEDGE_CARDS.map((card) => {
              const info = PRIORITY[card.source];
              const Icon = info.icon;
              return (
                <button key={card.id} className="card flex items-start gap-3 w-full text-left active:scale-[0.98] transition">
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${info.color}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">{card.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{card.summary}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
