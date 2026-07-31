"use client";

import { useState } from "react";
import { Check, X, Edit, Plus } from "lucide-react";
import { TopBar } from "@/components/TopBar";

type ReviewType = "章节" | "知识点" | "题目" | "解析";
type FilterType = "全部" | ReviewType;

interface ReviewItem {
  id: string;
  type: ReviewType;
  target: string;
  field: string;
  oldValue: string;
  newValue: string;
}

const reviewList: ReviewItem[] = [
  {
    id: "r1",
    type: "知识点",
    target: "旅游法立法宗旨",
    field: "内容描述",
    oldValue: "为保障旅游者和旅游经营者的合法权益，规范旅游市场秩序，保护和合理利用旅游资源，促进旅游业持续健康发展。",
    newValue: "为保障旅游者和旅游经营者的合法权益，规范旅游市场秩序，保护和合理利用旅游资源，促进旅游业持续健康发展，制定本法。",
  },
  {
    id: "r2",
    type: "章节",
    target: "第三章 合同与旅游服务合同",
    field: "章节名称",
    oldValue: "第三章 合同法概述",
    newValue: "第三章 合同与旅游服务合同",
  },
  {
    id: "r3",
    type: "题目",
    target: "单选题 q1",
    field: "题目选项",
    oldValue: "D. 2013年7月1日",
    newValue: "D. 2014年1月1日",
  },
  {
    id: "r4",
    type: "解析",
    target: "单选题 q2 解析",
    field: "解析内容",
    oldValue: "旅游者享有自主选择权、知悉真情权两项权利。",
    newValue: "《旅游法》规定旅游者享有自主选择权、知悉真情权、要求履约权、依法求偿权等。",
  },
];

const filterOptions: FilterType[] = ["全部", "章节", "知识点", "题目", "解析"];

export default function ReviewPage() {
  const [filter, setFilter] = useState<FilterType>("全部");

  const filtered =
    filter === "全部"
      ? reviewList
      : reviewList.filter((r) => r.type === filter);

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="内容审核" />
      <div className="max-w-md mx-auto px-4 py-6 space-y-5">
        {/* 筛选 + 新增 */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {filterOptions.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`chip flex-shrink-0 ${
                filter === f
                  ? "bg-brand-100 text-brand-700"
                  : "bg-slate-100 text-slate-600"
              }`}
            >
              {f}
            </button>
          ))}
          <button
            onClick={() => alert("新增内容功能")}
            className="btn-primary text-xs flex-shrink-0 ml-auto"
          >
            <Plus size={13} /> 新增内容
          </button>
        </div>

        {/* 待审核列表 */}
        <div className="space-y-3">
          {filtered.map((item) => (
            <div key={item.id} className="card space-y-3">
              <div className="flex items-center gap-2">
                <span
                  className={`chip ${
                    item.type === "知识点"
                      ? "bg-blue-100 text-blue-700"
                      : item.type === "章节"
                      ? "bg-purple-100 text-purple-700"
                      : item.type === "题目"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {item.type}
                </span>
                <span className="text-sm font-medium text-slate-800 truncate">
                  {item.target}
                </span>
              </div>

              <div>
                <p className="text-xs text-slate-400 mb-1">修改字段: {item.field}</p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="text-xs text-red-500 flex-shrink-0 mt-0.5">
                      旧:
                    </span>
                    <span className="text-red-500 line-through">
                      {item.oldValue}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-xs text-green-600 flex-shrink-0 mt-0.5">
                      新:
                    </span>
                    <span className="text-green-700">{item.newValue}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="btn-primary text-xs flex-1">
                  <Check size={13} /> 通过
                </button>
                <button className="btn-ghost text-xs flex-1 text-red-500">
                  <X size={13} /> 驳回
                </button>
                <button className="btn-ghost text-xs">
                  <Edit size={13} /> 编辑
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
