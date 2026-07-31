"use client";

import { Suspense } from "react";
import PracticeClient from "./PracticeClient";

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto p-4 text-center text-slate-400">加载中...</div>}>
      <PracticeClient />
    </Suspense>
  );
}
