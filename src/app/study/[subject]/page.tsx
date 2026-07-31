import Link from "next/link";
import { TEXTBOOKS, chaptersOf, type SubjectCode } from "@/lib/mock-data";
import { TopBar } from "@/components/TopBar";
import { ChevronRight } from "lucide-react";

const SUBJECT_DESC: Record<string, string> = {
  law: "掌握旅游相关法律法规，依法执业",
  business: "导游服务规范、技能与应急处理",
  national: "中国历史文化、宗教、民俗等基础知识",
  local: "全国各地旅游资源与文化特色",
};

export function generateStaticParams() {
  return TEXTBOOKS.map((tb) => ({ subject: tb.code }));
}

// Deterministic mock progress per chapter (0-100)
function mockProgress(chapterId: string): number {
  let hash = 0;
  for (let i = 0; i < chapterId.length; i++) {
    hash = ((hash << 5) - hash + chapterId.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 101;
}

export default function SubjectPage({
  params,
}: {
  params: { subject: string };
}) {
  const subject = params.subject as SubjectCode;
  const textbook = TEXTBOOKS.find((t) => t.code === subject)!;
  const chapters = chaptersOf(subject);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-8">
      <TopBar title={textbook.name} />

      {/* Textbook info card */}
      <div className="px-4 pt-4">
        <div
          className={`rounded-2xl bg-gradient-to-br ${textbook.color} p-4 shadow-sm`}
        >
          <div className="flex items-start gap-3">
            <span className="text-5xl leading-none">{textbook.icon}</span>
            <div className="flex-1 min-w-0">
              <h2 className="text-white font-bold text-lg">{textbook.name}</h2>
              <p className="text-white/85 text-xs mt-1">
                {SUBJECT_DESC[subject]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section title */}
      <div className="px-4 mt-5 mb-2">
        <h3 className="section-title">章节列表</h3>
        <p className="section-desc">共 {chapters.length} 章，点击进入学习</p>
      </div>

      {/* Chapter list */}
      <div className="px-4 space-y-2.5">
        {chapters.map((ch) => {
          const progress = mockProgress(ch.id);
          return (
            <Link key={ch.id} href={`/study/${subject}/${ch.id}`}>
              <div className="card flex items-center gap-3 active:scale-[0.98] transition">
                {/* Chapter number badge */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                  <span className="text-sm font-bold text-brand-700">
                    {ch.order}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {ch.title}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {ch.number}
                  </p>
                  {/* Progress bar */}
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-500 rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 w-8 text-right">
                      {progress}%
                    </span>
                  </div>
                </div>

                <ChevronRight className="h-5 w-5 text-slate-300 shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
