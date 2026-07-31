"use client";

import Link from "next/link";
import { MapPin, ChevronRight, BookOpen } from "lucide-react";
import TopBar from "@/components/TopBar";
import { GUIDE_SCRIPTS } from "@/lib/mock-data";

const REGIONS = GUIDE_SCRIPTS.reduce((acc, script) => {
  if (!acc[script.region]) acc[script.region] = [];
  acc[script.region].push(script);
  return acc;
}, {} as Record<string, typeof GUIDE_SCRIPTS>);

export default function ScriptsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="导游词库" />
      <div className="max-w-md mx-auto px-4 py-4 space-y-5">
        <div>
          <h2 className="section-title">标准导游词</h2>
          <p className="section-desc">按地区分类，涵盖核心景点</p>
        </div>

        {Object.entries(REGIONS).map(([region, scripts]) => (
          <div key={region}>
            <div className="flex items-center gap-1.5 mb-2">
              <MapPin className="h-4 w-4 text-brand-600" />
              <h3 className="section-title">{region}</h3>
              <span className="text-xs text-slate-400 ml-1">({scripts.length})</span>
            </div>
            <div className="space-y-2">
              {scripts.map((s) => (
                <Link
                  key={s.id}
                  href={`/scripts/${s.id}`}
                  className="card flex items-center gap-3 active:scale-95 transition"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-600 shrink-0">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">{s.scenicSpot}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{s.summary}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
