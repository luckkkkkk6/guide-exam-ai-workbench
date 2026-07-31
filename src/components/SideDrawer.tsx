"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import {
  X,
  Home,
  BookOpen,
  FileQuestion,
  Brain,
  CalendarCheck,
  Mic,
  BookMarked,
  BarChart3,
  Bot,
  Settings,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  href?: string;
  children?: { label: string; href: string }[];
}

const menuItems: MenuItem[] = [
  { label: "首页", icon: <Home size={20} />, href: "/" },
  {
    label: "笔试学习",
    icon: <BookOpen size={20} />,
    children: [
      { label: "法律法规", href: "/study/law" },
      { label: "导游业务", href: "/study/business" },
      { label: "全国导游基础知识", href: "/study/national" },
      { label: "地方导游基础知识", href: "/study/local" },
    ],
  },
  { label: "AI题库", icon: <FileQuestion size={20} />, href: "/quiz" },
  { label: "知识整理中心", icon: <Brain size={20} />, href: "/knowledge" },
  { label: "学习计划", icon: <CalendarCheck size={20} />, href: "/plan" },
  { label: "面试训练", icon: <Mic size={20} />, href: "/interview" },
  { label: "导游词库", icon: <BookMarked size={20} />, href: "/scripts" },
  { label: "学习数据", icon: <BarChart3 size={20} />, href: "/stats" },
  { label: "AI学习助手", icon: <Bot size={20} />, href: "/assistant" },
  { label: "内容管理后台", icon: <Settings size={20} />, href: "/admin" },
];

export function SideDrawer() {
  const pathname = usePathname();
  const { drawerOpen, setDrawerOpen } = useAppStore();
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const toggleGroup = (label: string) => {
    setExpandedGroup((prev) => (prev === label ? null : label));
  };

  const renderMenuItem = (item: MenuItem) => {
    if (item.children) {
      const isExpanded = expandedGroup === item.label;
      const hasActiveChild = item.children.some((c) => isActive(c.href));

      return (
        <div key={item.label}>
          <button
            onClick={() => toggleGroup(item.label)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
              hasActiveChild
                ? "bg-brand-50 text-brand-700 font-medium"
                : "text-slate-700 hover:bg-slate-100"
            )}
          >
            <span className="flex-shrink-0">{item.icon}</span>
            <span className="flex-1 text-left">{item.label}</span>
            {isExpanded ? (
              <ChevronDown size={16} className="text-slate-400" />
            ) : (
              <ChevronRight size={16} className="text-slate-400" />
            )}
          </button>
          {isExpanded && (
            <div className="ml-9 mt-1 space-y-0.5">
              {item.children.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  onClick={() => setDrawerOpen(false)}
                  className={cn(
                    "block rounded-lg px-3 py-2 text-sm transition",
                    isActive(child.href)
                      ? "bg-brand-50 text-brand-700 font-medium"
                      : "text-slate-600 hover:bg-slate-100"
                  )}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={item.href}
        href={item.href!}
        onClick={() => setDrawerOpen(false)}
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
          isActive(item.href!)
            ? "bg-brand-50 text-brand-700 font-medium"
            : "text-slate-700 hover:bg-slate-100"
        )}
      >
        <span className="flex-shrink-0">{item.icon}</span>
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* 遮罩层 */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 transition-opacity"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* 抽屉面板 */}
      <div
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-[280px] bg-white shadow-xl transition-transform duration-300",
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* 顶部 */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5">
          <h2 className="text-base font-semibold text-slate-900">导游备考</h2>
          <button
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* 菜单列表 */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {menuItems.map(renderMenuItem)}
        </nav>
      </div>
    </>
  );
}
