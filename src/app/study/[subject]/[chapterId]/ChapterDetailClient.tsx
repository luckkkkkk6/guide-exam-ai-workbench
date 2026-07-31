"use client";

import { useState } from "react";
import Link from "next/link";
import { CHAPTERS, TEXTBOOKS, type SubjectCode } from "@/lib/mock-data";
import { TopBar } from "@/components/TopBar";
import KnowledgeTree, { type TreeNode } from "@/components/KnowledgeTree";
import Mindmap from "@/components/Mindmap";
import {
  Star,
  Sparkles,
  PenTool,
  Brain,
  Layers,
  Play,
  AlertCircle,
  Download,
  type LucideIcon,
} from "lucide-react";

const TABS = [
  { key: "framework", label: "知识框架" },
  { key: "summary", label: "知识点总结" },
  { key: "mindmap", label: "思维导图" },
  { key: "memory", label: "AI记忆" },
  { key: "practice", label: "章节练习" },
] as const;

type TabKey = (typeof TABS)[number]["key"];

// --- Mock data generators ---

function buildTree(chapter: (typeof CHAPTERS)[number]): TreeNode[] {
  return [
    {
      label: chapter.title,
      children: chapter.sections.map((s, i) => ({
        label: s,
        highlight: i === 0,
        children: [
          {
            label: "基本概念与定义",
          },
          {
            label: "核心要点",
            highlight: i === 0,
          },
          {
            label: "常见考点",
          },
        ],
      })),
    },
  ];
}

const SUMMARY_CARDS = [
  {
    title: "基本概念与适用范围",
    stars: 5,
    tags: ["核心知识点", "高频考点"],
    desc: "理解该章节的核心概念定义，掌握适用范围与法律效力。历年考试中出现频率极高，需重点记忆。",
  },
  {
    title: "主体权利与义务",
    stars: 4,
    tags: ["高频考点", "易错点"],
    desc: "区分不同主体的权利义务关系，注意易混淆的权利类别和适用顺序，选择题和判断题常考。",
  },
  {
    title: "法律责任与处罚",
    stars: 4,
    tags: ["数字类考点"],
    desc: "记住各类违法行为对应的处罚标准、罚款金额区间及适用条件，数字类考点需精确记忆。",
  },
  {
    title: "实务应用与案例分析",
    stars: 3,
    tags: ["易错点"],
    desc: "结合实际案例理解法规的适用场景，注意特殊情况下的法律适用原则和例外条款。",
  },
];

const MEMORY_METHODS: { icon: LucideIcon; title: string; content: string }[] = [
  {
    icon: Brain,
    title: "口诀记忆",
    content:
      "将核心知识点编成朗朗上口的口诀，如\"旅游者四权利：选择知真情，要求依法偿\"，通过押韵帮助快速回忆关键要素。",
  },
  {
    icon: Layers,
    title: "联想记忆",
    content:
      "将抽象法条与生活场景关联，如将旅游合同联想为\"订外卖\"——下单（要约）、确认（承诺）、送餐（履约）、评价（反馈），帮助理解合同流程。",
  },
  {
    icon: PenTool,
    title: "对比记忆",
    content:
      "将相似概念并排对比，如\"旅行社质量保证金 vs 旅游服务质量保证金\"，列出异同表格，突出差异点，防止混淆。",
  },
  {
    icon: Sparkles,
    title: "故事记忆",
    content:
      "构建一个完整故事串联知识点：小李报名旅行团→签订合同→导游带团→突发状况处理→投诉维权，将法规融入故事情节加深记忆。",
  },
];

export default function ChapterDetailClient({
  subject,
  chapterId,
}: {
  subject: string;
  chapterId: string;
}) {
  const sc = subject as SubjectCode;
  const chapter = CHAPTERS.find((c) => c.id === chapterId)!;
  const textbook = TEXTBOOKS.find((t) => t.code === sc)!;
  const [activeTab, setActiveTab] = useState<TabKey>("framework");

  const tree = buildTree(chapter);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-8">
      <TopBar title={chapter.title} />

      {/* Chapter header */}
      <div className="px-4 pt-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${textbook.color}`}
            >
              <span className="text-2xl">{textbook.icon}</span>
            </div>
            <div className="flex-1">
              <p className="text-xs text-slate-400">{chapter.number}</p>
              <h2 className="text-base font-bold text-slate-900">
                {chapter.title}
              </h2>
            </div>
          </div>
          <div className="mt-3 flex gap-2 flex-wrap">
            {chapter.sections.map((s) => (
              <span key={s} className="chip bg-slate-100 text-slate-600">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur px-2 py-2 mt-2 no-scrollbar overflow-x-auto">
        <div className="flex gap-1 min-w-min">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                activeTab === tab.key
                  ? "bg-brand-600 text-white"
                  : "bg-white text-slate-500 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-4 mt-2">
        {activeTab === "framework" && (
          <KnowledgeTree title="知识框架" nodes={tree} />
        )}

        {activeTab === "summary" && (
          <div className="space-y-3">
            {SUMMARY_CARDS.map((card, idx) => (
              <div key={idx} className="card">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 flex-1">
                    {card.title}
                  </h3>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < card.stars
                            ? "fill-amber-400 text-amber-400"
                            : "text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-2 flex gap-1.5 flex-wrap">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`chip ${
                        tag === "核心知识点"
                          ? "bg-brand-100 text-brand-700"
                          : tag === "高频考点"
                          ? "bg-rose-100 text-rose-600"
                          : tag === "易错点"
                          ? "bg-amber-100 text-amber-600"
                          : "bg-sky-100 text-sky-600"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "mindmap" && (
          <div className="card">
            <h3 className="section-title mb-1">思维导图</h3>
            <p className="section-desc mb-3">
              以章节标题为中心，梳理核心分支
            </p>
            <Mindmap center={chapter.title} branches={chapter.sections.slice(0, 5)} />
            <button
              className="btn-ghost w-full mt-4"
              onClick={() => alert("已保存")}
            >
              <Download className="h-4 w-4" />
              保存图片
            </button>
          </div>
        )}

        {activeTab === "memory" && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Sparkles className="h-4 w-4 text-brand-600" />
              <span className="text-xs font-medium text-brand-700">
                AI 智能记忆助手
              </span>
            </div>
            {MEMORY_METHODS.map((method, idx) => {
              const Icon = method.icon;
              return (
                <div key={idx} className="card">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50">
                      <Icon className="h-4 w-4 text-brand-600" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {method.title}
                    </h3>
                    <span className="ml-auto chip bg-brand-100 text-brand-700">
                      AI生成
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {method.content}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "practice" && (
          <div className="space-y-4">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="section-title">章节练习</h3>
                  <p className="section-desc">共 8 道题目</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
                  <Play className="h-5 w-5 text-brand-600" />
                </div>
              </div>

              {/* Stats */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-2xl font-bold text-slate-900">0</p>
                  <p className="text-xs text-slate-500 mt-0.5">已做题数</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-center">
                  <p className="text-2xl font-bold text-slate-900">—</p>
                  <p className="text-xs text-slate-500 mt-0.5">正确率</p>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <Link href={`/quiz?chapter=${chapter.id}&mode=practice`}>
              <button className="btn-primary w-full">
                <Play className="h-4 w-4" />
                开始练习
              </button>
            </Link>
            <Link href="/quiz/wrong">
              <button className="btn-ghost w-full">
                <AlertCircle className="h-4 w-4" />
                查看错题
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
