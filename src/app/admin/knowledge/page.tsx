"use client";

import { useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  Edit,
  Plus,
  Trash2,
  Upload,
  BookOpen,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { TEXTBOOKS, chaptersOf, type SubjectCode } from "@/lib/mock-data";

export default function KnowledgePage() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalSections = TEXTBOOKS.reduce((sum, t) => {
    const chapters = chaptersOf(t.code);
    return sum + chapters.reduce((s, ch) => s + ch.sections.length, 0);
  }, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="知识库管理" />
      <div className="max-w-md mx-auto px-4 py-6 space-y-5">
        {/* 统计 */}
        <div className="card">
          <div className="flex items-center justify-between mb-3">
            <h3 className="section-title">知识库概览</h3>
            <button className="btn-primary text-xs">
              <Upload size={13} /> 批量导入
            </button>
          </div>
          <div className="grid grid-cols-5 gap-1 text-center text-xs">
            <div className="bg-slate-50 rounded-lg py-2">
              <p className="text-brand-700 font-bold text-lg">
                {TEXTBOOKS.length}
              </p>
              <p className="text-slate-400">教材</p>
            </div>
            <div className="bg-slate-50 rounded-lg py-2">
              <p className="text-brand-700 font-bold text-lg">32</p>
              <p className="text-slate-400">章节</p>
            </div>
            <div className="bg-slate-50 rounded-lg py-2">
              <p className="text-brand-700 font-bold text-lg">
                {totalSections}
              </p>
              <p className="text-slate-400">小节</p>
            </div>
            <div className="bg-slate-50 rounded-lg py-2">
              <p className="text-brand-700 font-bold text-lg">0</p>
              <p className="text-slate-400">知识点</p>
            </div>
            <div className="bg-slate-50 rounded-lg py-2">
              <p className="text-brand-700 font-bold text-lg">0</p>
              <p className="text-slate-400">题目</p>
            </div>
          </div>
        </div>

        {/* 树形结构 */}
        <div className="card space-y-1">
          <h3 className="section-title mb-3">知识库结构</h3>

          {TEXTBOOKS.map((tb) => {
            const tbId = `tb-${tb.code}`;
            const isTbOpen = expanded.has(tbId);

            return (
              <div key={tb.code} className="border border-slate-100 rounded-xl overflow-hidden">
                {/* 教材层级 */}
                <div className="flex items-center justify-between px-3 py-2.5 bg-slate-50 hover:bg-slate-100 transition">
                  <button
                    onClick={() => toggle(tbId)}
                    className="flex items-center gap-2 flex-1 text-left"
                  >
                    {isTbOpen ? (
                      <ChevronDown size={16} className="text-slate-400" />
                    ) : (
                      <ChevronRight size={16} className="text-slate-400" />
                    )}
                    <BookOpen size={16} className="text-brand-600" />
                    <span className="text-sm font-semibold text-slate-800">
                      {tb.name}
                    </span>
                  </button>
                  <div className="flex items-center gap-1">
                    <button className="p-1 rounded text-slate-400 hover:text-brand-600">
                      <Edit size={13} />
                    </button>
                    <button className="p-1 rounded text-slate-400 hover:text-brand-600">
                      <Plus size={13} />
                    </button>
                    <button className="p-1 rounded text-slate-400 hover:text-red-500">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                {/* 章节层级 */}
                {isTbOpen &&
                  chaptersOf(tb.code).map((ch) => {
                    const chId = `ch-${ch.id}`;
                    const isChOpen = expanded.has(chId);

                    return (
                      <div key={ch.id}>
                        <div className="flex items-center justify-between px-5 py-2 border-t border-slate-50 hover:bg-slate-50/50 transition">
                          <button
                            onClick={() => toggle(chId)}
                            className="flex items-center gap-2 flex-1 text-left"
                          >
                            {isChOpen ? (
                              <ChevronDown size={14} className="text-slate-400" />
                            ) : (
                              <ChevronRight size={14} className="text-slate-400" />
                            )}
                            <span className="text-sm text-slate-700">
                              {ch.number} {ch.title}
                            </span>
                          </button>
                          <div className="flex items-center gap-1">
                            <button className="p-1 rounded text-slate-400 hover:text-brand-600">
                              <Edit size={12} />
                            </button>
                            <button className="p-1 rounded text-slate-400 hover:text-brand-600">
                              <Plus size={12} />
                            </button>
                            <button className="p-1 rounded text-slate-400 hover:text-red-500">
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>

                        {/* 小节层级 */}
                        {isChOpen &&
                          ch.sections.map((sec, idx) => (
                            <div
                              key={`${ch.id}-sec-${idx}`}
                              className="flex items-center justify-between px-7 py-1.5 border-t border-slate-50 hover:bg-slate-50/50 transition"
                            >
                              <span className="text-xs text-slate-500 pl-5">
                                {sec}
                              </span>
                              <div className="flex items-center gap-1">
                                <button className="p-1 rounded text-slate-400 hover:text-brand-600">
                                  <Edit size={11} />
                                </button>
                                <button className="p-1 rounded text-slate-400 hover:text-brand-600">
                                  <Plus size={11} />
                                </button>
                                <button className="p-1 rounded text-slate-400 hover:text-red-500">
                                  <Trash2 size={11} />
                                </button>
                              </div>
                            </div>
                          ))}

                        {/* 知识点占位 */}
                        {isChOpen && (
                          <div className="px-7 py-1 border-t border-slate-50 text-xs text-slate-300 italic pl-7">
                            暂无知识点
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>

        {/* 图例 */}
        <div className="flex items-center gap-4 text-xs text-slate-400 px-1">
          <span>结构: 教材 → 科目 → 章节 → 小节 → 知识点 → 关联题目 → 错题记录</span>
        </div>
      </div>
    </div>
  );
}
