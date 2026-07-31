"use client";

import { useRouter } from "next/navigation";
import { FileText, Cpu, CheckCircle, Database } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { TEXTBOOKS, CHAPTERS } from "@/lib/mock-data";

const entries = [
  {
    icon: FileText,
    label: "资料管理",
    desc: "上传教材/笔记/题库/导游词",
    path: "/admin/upload",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Cpu,
    label: "AI处理管理",
    desc: "查看AI解析结果、修改、发布",
    path: "/admin/ai-process",
    color: "text-purple-600 bg-purple-50",
  },
  {
    icon: CheckCircle,
    label: "内容审核",
    desc: "修改知识点/章节/题目/解析",
    path: "/admin/review",
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Database,
    label: "知识库管理",
    desc: "知识库结构管理",
    path: "/admin/knowledge",
    color: "text-amber-600 bg-amber-50",
  },
];

export default function AdminPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="内容管理后台" />
      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* 功能入口 */}
        <div className="grid grid-cols-2 gap-3">
          {entries.map((e) => (
            <button
              key={e.label}
              onClick={() => router.push(e.path)}
              className="card flex flex-col items-center gap-2 p-5 text-center hover:shadow-md transition active:scale-95"
            >
              <div className={`rounded-xl p-3 ${e.color}`}>
                <e.icon size={28} />
              </div>
              <span className="text-sm font-semibold text-slate-800">
                {e.label}
              </span>
              <span className="text-xs text-slate-400 leading-relaxed">
                {e.desc}
              </span>
            </button>
          ))}
        </div>

        {/* 系统统计 */}
        <div className="card space-y-3">
          <h3 className="section-title">系统统计</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between px-3 py-2 bg-slate-50 rounded-lg">
              <span className="text-slate-500">教材</span>
              <span className="font-semibold text-brand-600">
                {TEXTBOOKS.length} 本
              </span>
            </div>
            <div className="flex justify-between px-3 py-2 bg-slate-50 rounded-lg">
              <span className="text-slate-500">章节</span>
              <span className="font-semibold text-brand-600">
                {CHAPTERS.length} 个
              </span>
            </div>
            <div className="flex justify-between px-3 py-2 bg-slate-50 rounded-lg">
              <span className="text-slate-500">知识点</span>
              <span className="font-semibold text-brand-600">0</span>
            </div>
            <div className="flex justify-between px-3 py-2 bg-slate-50 rounded-lg">
              <span className="text-slate-500">题目</span>
              <span className="font-semibold text-brand-600">0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
