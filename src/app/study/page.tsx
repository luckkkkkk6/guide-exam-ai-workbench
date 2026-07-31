import Link from "next/link";
import { TEXTBOOKS } from "@/lib/mock-data";
import { TopBar } from "@/components/TopBar";
import { BookOpen } from "lucide-react";

const DESC: Record<string, string> = {
  law: "掌握旅游相关法律法规，依法执业",
  business: "导游服务规范、技能与应急处理",
  national: "中国历史文化、宗教、民俗等基础知识",
  local: "全国各地旅游资源与文化特色",
};

export default function StudyPage() {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-8">
      <TopBar title="笔试学习" />

      {/* Header */}
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-slate-900">笔试学习</h1>
        <p className="text-sm text-slate-500 mt-1">
          选择科目开始系统复习，共4本教材
        </p>
      </div>

      {/* Textbook cards */}
      <div className="px-4 mt-3 space-y-3">
        {TEXTBOOKS.map((tb) => (
          <Link key={tb.code} href={`/study/${tb.code}`}>
            <div
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${tb.color} p-4 shadow-sm active:scale-[0.98] transition`}
            >
              <div className="flex items-start gap-3">
                <span className="text-4xl leading-none">{tb.icon}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-base">{tb.name}</h3>
                  <p className="text-white/80 text-xs mt-0.5">{DESC[tb.code]}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-white/90 text-xs">
                    <BookOpen className="h-3 w-3" />
                    <span>共8章</span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-white/90 text-xs mb-1">
                  <span>学习进度</span>
                  <span>0%</span>
                </div>
                <div className="h-1.5 bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full" style={{ width: "0%" }} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
