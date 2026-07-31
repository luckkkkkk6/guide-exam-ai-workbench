import { CHAPTERS, TEXTBOOKS } from "@/lib/mock-data";
import ChapterDetailClient from "./ChapterDetailClient";

export function generateStaticParams() {
  const params: { subject: string; chapterId: string }[] = [];
  for (const tb of TEXTBOOKS) {
    for (const ch of CHAPTERS.filter((c) => c.textbookCode === tb.code)) {
      params.push({ subject: tb.code, chapterId: ch.id });
    }
  }
  return params;
}

export default function ChapterPage({
  params,
}: {
  params: { subject: string; chapterId: string };
}) {
  return (
    <ChapterDetailClient subject={params.subject} chapterId={params.chapterId} />
  );
}
