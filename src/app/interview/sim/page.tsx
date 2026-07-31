"use client";

import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Mic, Send, Square, Loader2, Star, TrendingUp, MessageCircle } from "lucide-react";
import TopBar from "@/components/TopBar";
import { cn } from "@/lib/utils";

interface Message {
  role: "ai" | "user";
  content: string;
}

const AI_QUESTIONS = [
  "你好，请准备开始模拟面试。请先做一个自我介绍。",
  "好的，了解了。请问你为什么想成为一名导游？",
  "请简述地陪导游接站时的服务程序。",
  "如果游客在旅游中突发疾病，你作为导游应该如何处理？",
  "请介绍一处你最熟悉的景点，限时2分钟。",
  "游客对餐饮不满意提出投诉，你如何应对？",
  "好的，面试模拟到此结束。感谢你的参与！",
];

function SimClient() {
  const searchParams = useSearchParams();
  const scriptId = searchParams.get("script");

  const [messages, setMessages] = useState<Message[]>(
    scriptId
      ? [{ role: "ai", content: `你好，我看到你选择了导游词模拟。请先背诵一遍你准备的导游词，我会进行点评。` }]
      : [{ role: "ai", content: AI_QUESTIONS[0] }]
  );
  const [input, setInput] = useState("");
  const [questionIndex, setQuestionIndex] = useState(1);
  const [finished, setFinished] = useState(false);
  const [scores, setScores] = useState<{ label: string; score: number; icon: typeof Star }[] | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || finished) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const nextQ = AI_QUESTIONS[questionIndex] || "面试已结束，感谢参与！";
      setMessages((prev) => [...prev, { role: "ai", content: nextQ }]);
      setQuestionIndex((i) => i + 1);
    }, 800);
  };

  const handleEnd = () => {
    setFinished(true);
    const labels = [
      { label: "内容完整度", icon: Star },
      { label: "表达能力", icon: MessageCircle },
      { label: "流畅度", icon: TrendingUp },
      { label: "专业性", icon: Mic },
    ];
    const result = labels.map((l) => ({
      ...l,
      score: Math.floor(Math.random() * 30) + 65,
    }));
    setScores(result);
  };

  if (finished && scores) {
    const avg = Math.round(scores.reduce((s, i) => s + i.score, 0) / scores.length);
    return (
      <div className="min-h-screen bg-slate-50">
        <TopBar title="面试评分" />
        <div className="max-w-md mx-auto px-4 py-8 space-y-4">
          <div className="card text-center">
            <p className="text-sm text-slate-500">综合评分</p>
            <p className="text-5xl font-bold text-brand-600 mt-2">{avg}</p>
            <p className="text-xs text-slate-400 mt-1">满分100分</p>
          </div>
          <div className="card space-y-3">
            <h3 className="section-title">各项评分</h3>
            {scores.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-700 flex-1">{s.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-500" style={{ width: `${s.score}%` }} />
                    </div>
                    <span className="text-sm font-bold text-slate-900 w-8 text-right">{s.score}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="card">
            <h3 className="section-title">改进建议</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              <li className="flex gap-2"><span className="text-brand-500">1.</span> 开场白可以更加自然，减少背诵感</li>
              <li className="flex gap-2"><span className="text-brand-500">2.</span> 应急处理流程描述清晰，但细节可更完善</li>
              <li className="flex gap-2"><span className="text-brand-500">3.</span> 景点讲解时注意与游客互动，不要只顾输出</li>
              <li className="flex gap-2"><span className="text-brand-500">4.</span> 专业术语使用准确，继续保持</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <TopBar title="AI模拟面试" />
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
        {/* end button */}
        <div className="px-4 pt-2 flex justify-end">
          <button onClick={handleEnd} className="btn-ghost text-xs px-3 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100">
            <Square className="h-3 w-3" /> 结束面试
          </button>
        </div>

        {/* messages */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-brand-600 text-white rounded-br-md"
                    : "bg-white text-slate-800 border border-slate-200 rounded-bl-md shadow-sm"
                )}
              >
                {msg.role === "ai" && (
                  <div className="flex items-center gap-1 mb-1 text-xs text-brand-600 font-medium">
                    <Mic className="h-3 w-3" /> AI考官
                  </div>
                )}
                {msg.content}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* input */}
        <div className="border-t border-slate-200 bg-white px-4 py-3 flex items-center gap-2 pb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="输入你的回答..."
            className="input flex-1"
            disabled={finished}
          />
          <button onClick={handleSend} disabled={!input.trim()} className="btn-primary px-3 py-2.5">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function InterviewSimPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto p-4 text-center text-slate-400">加载中...</div>}>
      <SimClient />
    </Suspense>
  );
}
