"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, BookOpen, Lightbulb, GraduationCap, HelpCircle } from "lucide-react";
import TopBar from "@/components/TopBar";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "ai";
  content: string;
}

const QUICK_QUESTIONS = [
  "这个知识点怎么记？",
  "旅游法的核心要点是什么？",
  "导游服务程序有哪些？",
  "如何准备面试？",
];

const RESPONSES: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["记忆", "怎么记", "背诵"],
    reply: `**记忆口诀推荐**\n\n可以用谐音联想法：\n\n- **旅游者权利**：自主选择 → "自选"\n- **知悉真情** → "知情"\n- **要求履约** → "履约"\n- **依法求偿** → "求偿"\n\n口诀：**自·知·履·求** → 谐音「自如旅求」（自如地旅行要求）\n\n**通俗解释**：就像网购一样——你可以选（自主选择），有权知道详情（知悉真情），要求按约发货（要求履约），出了问题可以索赔（依法求偿）。\n\n**复习建议**：每天背一遍口诀，3天后就能形成长期记忆。`,
  },
  {
    keywords: ["旅游法", "法律", "核心要点"],
    reply: `**旅游法核心要点**\n\n**1. 立法目的**（第1条）\n保障旅游者和旅游经营者的合法权益，规范旅游市场秩序，保护和合理利用旅游资源。\n\n**2. 适用范围**（第2条）\n在中华人民共和国境内的旅游活动及为旅游活动提供服务的经营者。\n\n**3. 旅游者权利**（第9-16条）\n- 自主选择权\n- 知悉真情权\n- 要求履约权\n- 依法求偿权\n- 人身、财产安全权\n\n**4. 旅游经营者义务**\n- 不得虚假宣传\n- 不得强迫交易\n- 不得索取小费\n\n**记忆口诀**：一目的、二范围、三权利、四义务\n\n**案例分析**：某旅行社强制购物 → 违反自主选择权，可依据《旅游法》第35条投诉。`,
  },
  {
    keywords: ["服务程序", "导游服务", "程序"],
    reply: `**导游服务程序**\n\n**地陪导游服务流程**：\n\n1. **接站准备**：了解旅游团情况，核实接待单\n2. **接站服务**：提前到达，举旗接团，清点人数和行李\n3. **途中服务**：致欢迎词，介绍本地概况，预告行程\n4. **入住服务**：分发房卡，介绍酒店设施\n5. **商定日程**：与领队确认行程细节\n6. **参观游览**：沿途讲解，景点导游，提醒安全\n7. **购物餐饮**：推荐特色，提醒注意\n8. **送站准备**：确认票据，通知时间和地点\n9. **送站服务**：致欢送词，清点行李，送别\n\n**记忆口诀**：准备→接站→途中→入住→商定→游览→购物→送站\n\n**案例分析**：如果导游跳过第5步直接游览，可能导致游客投诉。`,
  },
  {
    keywords: ["面试", "准备", "面试技巧"],
    reply: `**面试备考指南**\n\n**一、面试流程**\n1. 自我介绍（1-2分钟）\n2. 景点讲解（自选）\n3. 考官提问（5-8题）\n\n**二、准备要点**\n- **导游词**：背熟1-2个景点，包括开场、正文、收尾\n- **专业知识**：法规、业务、基础知识\n- **应急处理**：常见突发场景（疾病、投诉、事故）\n\n**三、评分标准**\n- 内容完整度（35%）\n- 语言表达（25%）\n- 形象礼仪（15%）\n- 应变能力（25%）\n\n**四、注意事项**\n- 着装得体，佩戴证件\n- 眼神自然，微笑面对\n- 使用规范讲解词，不要随意编造\n\n**建议**：多进行模拟面试练习，本应用的【AI模拟面试】功能可以帮助你！`,
  },
];

const DEFAULT_REPLY = `好的，我来帮你分析这个问题。\n\n**通俗解释**：这个问题涉及导游考试的核心知识点，建议从以下几个方面理解：\n\n1. **基础概念**：首先明确定义和范围\n2. **关键要点**：抓住核心条款和规定\n3. **实际应用**：结合案例理解\n\n**记忆口诀**：先记框架，再填细节，用案例串联。\n\n**复习建议**：建议结合教材和刷题同步进行，效果更好。`;

function findReply(question: string): string {
  for (const r of RESPONSES) {
    if (r.keywords.some((k) => question.includes(k))) {
      return r.reply;
    }
  }
  return DEFAULT_REPLY;
}

function renderContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return <p key={i} className="font-semibold text-slate-900 mt-2">{line.slice(2, -2)}</p>;
    }
    if (line.startsWith("- ")) {
      const content = line.slice(2);
      return <p key={i} className="ml-4 text-slate-600">• {renderInline(content)}</p>;
    }
    if (/^\d+\.\s/.test(line)) {
      return <p key={i} className="ml-4 text-slate-600">{line}</p>;
    }
    if (line.trim() === "") return <div key={i} className="h-2" />;
    return <p key={i} className="text-slate-600">{renderInline(line)}</p>;
  });
}

function renderInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return <span key={i} className="font-semibold text-slate-900">{p.slice(2, -2)}</span>;
    }
    return <span key={i}>{p}</span>;
  });
}

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", content: "你好！我是AI学习助手，有什么学习上的问题尽管问我。" },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const handleSend = (text?: string) => {
    const q = text || input.trim();
    if (!q) return;
    setMessages((prev) => [...prev, { role: "user", content: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      const reply = findReply(q);
      setMessages((prev) => [...prev, { role: "ai", content: reply }]);
      setThinking(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <TopBar title="AI学习助手" />
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
        {/* messages */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
          {messages.map((msg, i) => (
            <div key={i} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-brand-600 text-white rounded-br-md"
                    : "bg-white text-slate-800 border border-slate-200 rounded-bl-md shadow-sm"
                )}
              >
                {msg.role === "ai" && (
                  <div className="flex items-center gap-1 mb-1.5 text-xs text-brand-600 font-medium">
                    <Sparkles className="h-3 w-3" /> AI助手
                  </div>
                )}
                {msg.role === "ai" ? <div className="space-y-0.5">{renderContent(msg.content)}</div> : msg.content}
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-md px-3.5 py-2.5 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  正在思考...
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* quick questions */}
        {messages.length <= 1 && (
          <div className="px-4 py-2 flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="chip bg-brand-50 text-brand-700 border border-brand-200 px-3 py-1.5 hover:bg-brand-100 transition"
              >
                <HelpCircle className="h-3 w-3" /> {q}
              </button>
            ))}
          </div>
        )}

        {/* input */}
        <div className="border-t border-slate-200 bg-white px-4 py-3 flex items-center gap-2 pb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="问我任何问题..."
            className="input flex-1"
          />
          <button onClick={() => handleSend()} disabled={!input.trim()} className="btn-primary px-3 py-2.5">
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
