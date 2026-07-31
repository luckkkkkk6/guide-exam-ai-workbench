"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Task {
  id: string;
  text: string;
  done: boolean;
}

interface AppState {
  // 抽屉菜单开关
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  // 考试日期（默认 11月）
  examDate: string;
  setExamDate: (d: string) => void;
  // 累计学习统计（前端模拟）
  stats: {
    totalMinutes: number;
    completedChapters: number;
    questionCount: number;
    correctRate: number;
    streakDays: number;
  };
  addStudyMinutes: (n: number) => void;
  // 今日学习任务（用户可编辑，持久化）
  tasks: Task[];
  addTask: (text: string) => void;
  updateTask: (id: string, text: string) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;
  clearDoneTasks: () => void;
}

const DEFAULT_TASKS: Task[] = [
  { id: "t1", text: "完成「导游业务」第3章学习", done: false },
  { id: "t2", text: "刷30道题库练习题", done: false },
  { id: "t3", text: "复习「法律法规」高频考点", done: false },
  { id: "t4", text: "练习1篇景点导游词", done: false },
];

function uid() {
  return `t_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      drawerOpen: false,
      setDrawerOpen: (v) => set({ drawerOpen: v }),
      examDate: "2026-11-23",
      setExamDate: (d) => set({ examDate: d }),
      stats: {
        totalMinutes: 1280,
        completedChapters: 12,
        questionCount: 368,
        correctRate: 0.78,
        streakDays: 7,
      },
      addStudyMinutes: (n) =>
        set((s) => ({ stats: { ...s.stats, totalMinutes: s.stats.totalMinutes + n } })),
      tasks: DEFAULT_TASKS,
      addTask: (text) =>
        set((s) =>
          text.trim()
            ? { tasks: [...s.tasks, { id: uid(), text: text.trim(), done: false }] }
            : s
        ),
      updateTask: (id, text) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, text } : t)),
        })),
      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),
      clearDoneTasks: () =>
        set((s) => ({ tasks: s.tasks.filter((t) => !t.done) })),
    }),
    { name: "guide-exam-store" }
  )
);
