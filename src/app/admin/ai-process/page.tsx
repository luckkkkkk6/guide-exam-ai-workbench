"use client";

import { useState } from "react";
import {
  Eye,
  Check,
  RefreshCw,
  Edit,
  Send,
  Trash2,
  ArrowDownCircle,
} from "lucide-react";
import { TopBar } from "@/components/TopBar";

const tabs = ["解析结果", "自动生成内容", "发布管理"];

interface ParseItem {
  id: string;
  source: string;
  subject: string;
  chapter: string;
  section: string;
  knowledgePoint: string;
  status: "待审核" | "已确认";
}

const parseList: ParseItem[] = [
  {
    id: "p1",
    source: "导游业务-完整版.pdf",
    subject: "导游业务",
    chapter: "第一章 导游服务概述",
    section: "导游服务概念",
    knowledgePoint: "导游服务的定义与特点",
    status: "已确认",
  },
  {
    id: "p2",
    source: "法律法规重点笔记.docx",
    subject: "政策与法律法规",
    chapter: "第二章 旅游法及相关法规",
    section: "旅游法总则",
    knowledgePoint: "旅游法的立法宗旨",
    status: "待审核",
  },
  {
    id: "p3",
    source: "全国基础知识题库.xlsx",
    subject: "全国导游基础知识",
    chapter: "第三章 中国宗教文化",
    section: "佛教",
    knowledgePoint: "四大佛教名山",
    status: "待审核",
  },
];

interface GeneratedItem {
  id: string;
  type: string;
  chapter: string;
  time: string;
}

const generatedList: GeneratedItem[] = [
  {
    id: "g1",
    type: "知识点总结",
    chapter: "第一章 导游服务概述",
    time: "2025-07-30 14:22",
  },
  {
    id: "g2",
    type: "思维导图",
    chapter: "第二章 旅游法及相关法规",
    time: "2025-07-30 10:15",
  },
  {
    id: "g3",
    type: "记忆口诀",
    chapter: "第三章 中国宗教文化",
    time: "2025-07-29 18:40",
  },
  {
    id: "g4",
    type: "题目解析",
    chapter: "第四章 中国传统民俗",
    time: "2025-07-29 16:05",
  },
];

interface PublishedItem {
  id: string;
  title: string;
  type: string;
  publishTime: string;
}

const publishedList: PublishedItem[] = [
  {
    id: "pub1",
    title: "导游服务概述-知识点总结",
    type: "知识点总结",
    publishTime: "2025-07-28 09:00",
  },
  {
    id: "pub2",
    title: "旅游法重点-思维导图",
    type: "思维导图",
    publishTime: "2025-07-27 15:30",
  },
];

export default function AIProcessPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="AI处理管理" />
      <div className="max-w-md mx-auto px-4 py-6 space-y-5">
        {/* Tabs */}
        <div className="flex bg-slate-100 rounded-xl p-1">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${
                activeTab === i
                  ? "bg-white text-brand-700 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab 1: 解析结果 */}
        {activeTab === 0 && (
          <div className="space-y-3">
            {parseList.map((item) => (
              <div key={item.id} className="card space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 truncate max-w-[70%]">
                    来源: {item.source}
                  </span>
                  <span
                    className={`chip ${
                      item.status === "已确认"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="text-sm text-slate-700 space-y-0.5">
                  <p>
                    <span className="text-slate-400">教材:</span>{" "}
                    {item.subject}
                  </p>
                  <p>
                    <span className="text-slate-400">章节:</span>{" "}
                    {item.chapter}
                  </p>
                  <p>
                    <span className="text-slate-400">小节:</span>{" "}
                    {item.section}
                  </p>
                  <p>
                    <span className="text-slate-400">知识点:</span>{" "}
                    <span className="text-brand-700 font-medium">
                      {item.knowledgePoint}
                    </span>
                  </p>
                </div>
                <div className="flex gap-2 pt-1">
                  <button className="btn-ghost text-xs flex-1">
                    <Eye size={13} /> 查看详情
                  </button>
                  {item.status === "待审核" && (
                    <button className="btn-primary text-xs flex-1">
                      <Check size={13} /> 确认
                    </button>
                  )}
                  <button className="btn-ghost text-xs">
                    <RefreshCw size={13} /> 重新解析
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: 自动生成内容 */}
        {activeTab === 1 && (
          <div className="space-y-3">
            {generatedList.map((item) => (
              <div key={item.id} className="card flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-brand-700 text-lg">
                    {item.type === "知识点总结"
                      ? "📝"
                      : item.type === "思维导图"
                      ? "🧠"
                      : item.type === "记忆口诀"
                      ? "💡"
                      : "📖"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">
                    {item.type}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {item.chapter}
                  </p>
                  <p className="text-xs text-slate-400">{item.time}</p>
                </div>
                <div className="flex flex-col gap-1.5 flex-shrink-0">
                  <button className="btn-ghost text-xs px-3 py-1.5">
                    <Edit size={12} /> 编辑
                  </button>
                  <button className="btn-primary text-xs px-3 py-1.5">
                    <Send size={12} /> 发布
                  </button>
                  <button className="btn-ghost text-xs px-3 py-1.5 text-red-500">
                    <Trash2 size={12} /> 丢弃
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: 发布管理 */}
        {activeTab === 2 && (
          <div className="space-y-3">
            {publishedList.map((item) => (
              <div key={item.id} className="card flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Send size={18} className="text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">
                    {item.title}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-slate-400">{item.type}</span>
                    <span className="text-xs text-slate-400">
                      {item.publishTime}
                    </span>
                  </div>
                </div>
                <button className="btn-ghost text-xs flex-shrink-0 text-amber-600">
                  <ArrowDownCircle size={14} /> 下架
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
