"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Pencil, Trash2, X, Check } from "lucide-react";
import { useAppStore, type Task } from "@/store/app-store";

export function TaskList() {
  const tasks = useAppStore((s) => s.tasks);
  const addTask = useAppStore((s) => s.addTask);
  const updateTask = useAppStore((s) => s.updateTask);
  const removeTask = useAppStore((s) => s.removeTask);
  const toggleTask = useAppStore((s) => s.toggleTask);
  const clearDoneTasks = useAppStore((s) => s.clearDoneTasks);

  const [adding, setAdding] = useState(false);
  const [newText, setNewText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const doneCount = tasks.filter((t) => t.done).length;
  const hasDone = doneCount > 0;

  const commitAdd = () => {
    if (newText.trim()) {
      addTask(newText);
      setNewText("");
    }
    setAdding(false);
  };

  const commitEdit = () => {
    if (editingId && editText.trim()) {
      updateTask(editingId, editText.trim());
    }
    setEditingId(null);
    setEditText("");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="section-title">今日学习任务</h2>
        {hasDone && (
          <button
            onClick={clearDoneTasks}
            className="text-xs text-slate-400 hover:text-rose-500 transition"
          >
            清除已完成
          </button>
        )}
      </div>

      <div className="card space-y-1">
        {/* 任务列表 */}
        {tasks.length === 0 && !adding && (
          <p className="text-center text-sm text-slate-400 py-4">
            还没有任务，点击下方添加
          </p>
        )}

        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            editing={editingId === task.id}
            editText={editText}
            onToggle={() => toggleTask(task.id)}
            onStartEdit={() => {
              setEditingId(task.id);
              setEditText(task.text);
            }}
            onEditChange={setEditText}
            onCommitEdit={commitEdit}
            onCancelEdit={() => {
              setEditingId(null);
              setEditText("");
            }}
            onRemove={() => removeTask(task.id)}
          />
        ))}

        {/* 新增输入框 */}
        {adding && (
          <div className="flex items-center gap-2 py-1.5 px-1">
            <div className="flex-shrink-0 w-5 h-5 rounded border-2 border-dashed border-slate-300" />
            <input
              autoFocus
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitAdd();
                if (e.key === "Escape") {
                  setAdding(false);
                  setNewText("");
                }
              }}
              placeholder="输入任务内容…"
              className="flex-1 text-sm bg-transparent outline-none border-b border-brand-300 focus:border-brand-500 py-1"
            />
            <button
              onClick={commitAdd}
              className="flex-shrink-0 p-1 rounded text-brand-600 hover:bg-brand-50"
            >
              <Check size={16} />
            </button>
            <button
              onClick={() => {
                setAdding(false);
                setNewText("");
              }}
              className="flex-shrink-0 p-1 rounded text-slate-400 hover:bg-slate-100"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* 添加按钮 / 进度 */}
        {!adding && (
          <div className="pt-2 border-t border-slate-100 mt-1">
            <button
              onClick={() => setAdding(true)}
              className="w-full flex items-center justify-center gap-1 py-2 rounded-lg border-2 border-dashed border-brand-300 text-sm text-brand-600 hover:border-brand-500 hover:bg-brand-50 active:bg-brand-100 font-medium transition"
            >
              <Plus size={16} /> 添加任务
            </button>
            {tasks.length > 0 && (
              <p className="text-center text-xs text-slate-400 mt-1.5">
                {doneCount}/{tasks.length} 已完成
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface TaskRowProps {
  task: Task;
  editing: boolean;
  editText: string;
  onToggle: () => void;
  onStartEdit: () => void;
  onEditChange: (v: string) => void;
  onCommitEdit: () => void;
  onCancelEdit: () => void;
  onRemove: () => void;
}

function TaskRow({
  task,
  editing,
  editText,
  onToggle,
  onStartEdit,
  onEditChange,
  onCommitEdit,
  onCancelEdit,
  onRemove,
}: TaskRowProps) {
  if (editing) {
    return (
      <div className="flex items-center gap-2 py-1.5 px-1">
        <div className="flex-shrink-0 w-5 h-5 rounded border-2 border-slate-300" />
        <input
          autoFocus
          value={editText}
          onChange={(e) => onEditChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onCommitEdit();
            if (e.key === "Escape") onCancelEdit();
          }}
          className="flex-1 text-sm bg-transparent outline-none border-b border-brand-300 focus:border-brand-500 py-1"
        />
        <button
          onClick={onCommitEdit}
          className="flex-shrink-0 p-1 rounded text-brand-600 hover:bg-brand-50"
        >
          <Check size={16} />
        </button>
        <button
          onClick={onCancelEdit}
          className="flex-shrink-0 p-1 rounded text-slate-400 hover:bg-slate-100"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 py-1.5 px-1 rounded-lg">
      <div
        className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition cursor-pointer ${
          task.done ? "bg-brand-600 border-brand-600" : "border-slate-300"
        }`}
        onClick={onToggle}
      >
        {task.done && <CheckCircle2 size={14} className="text-white" />}
      </div>
      <span
        className={`flex-1 text-sm cursor-pointer ${
          task.done ? "text-slate-400 line-through" : "text-slate-700"
        }`}
        onClick={onToggle}
      >
        {task.text}
      </span>
      <button
        onClick={onStartEdit}
        className="flex-shrink-0 p-1.5 rounded-md text-slate-400 hover:text-brand-600 hover:bg-brand-50 active:bg-brand-100 transition"
        aria-label="编辑"
      >
        <Pencil size={15} />
      </button>
      <button
        onClick={onRemove}
        className="flex-shrink-0 p-1.5 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 active:bg-rose-100 transition"
        aria-label="删除"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}
