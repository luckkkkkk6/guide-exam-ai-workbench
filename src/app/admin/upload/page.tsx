"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Upload, FileText, Eye, RefreshCw, Trash2 } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { TEXTBOOKS } from "@/lib/mock-data";

interface MockFile {
  id: string;
  name: string;
  size: string;
  type: string;
  usage: string;
  status: "pending" | "processing" | "done";
}

const mockFiles: MockFile[] = [
  {
    id: "f1",
    name: "导游业务-完整版.pdf",
    size: "12.5 MB",
    type: "PDF",
    usage: "教材材料",
    status: "done",
  },
  {
    id: "f2",
    name: "法律法规重点笔记.docx",
    size: "3.2 MB",
    type: "Word",
    usage: "个人笔记",
    status: "done",
  },
  {
    id: "f3",
    name: "全国基础知识题库.xlsx",
    size: "8.7 MB",
    type: "Excel",
    usage: "题库导入",
    status: "processing",
  },
  {
    id: "f4",
    name: "故宫导游词-2025版.pdf",
    size: "1.8 MB",
    type: "PDF",
    usage: "导游词",
    status: "pending",
  },
];

const usageOptions = ["教材材料", "题库导入", "个人笔记", "导游词"];

const statusConfig: Record<MockFile["status"], { label: string; cls: string }> = {
  pending: { label: "待解析", cls: "chip bg-slate-100 text-slate-600" },
  processing: { label: "解析中", cls: "chip bg-blue-100 text-blue-700" },
  done: { label: "已完成", cls: "chip bg-green-100 text-green-700" },
};

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [usage, setUsage] = useState("教材材料");
  const [textbook, setTextbook] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        setSelectedFile(file);
      }
    },
    []
  );

  useEffect(() => {
    if (!selectedFile || !isUploading) return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 5);
      });
    }, 300);
    return () => clearInterval(interval);
  }, [selectedFile, isUploading]);

  const handleStartUpload = () => {
    if (selectedFile) {
      setIsUploading(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title="资料管理" />
      <div className="max-w-md mx-auto px-4 py-6 space-y-5">
        {/* 上传区域 */}
        <div className="card space-y-4">
          <h3 className="section-title">上传资料</h3>

          {/* 拖拽上传框 */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:border-brand-400 hover:bg-brand-50/30 transition"
          >
            <Upload size={32} className="text-slate-400" />
            <p className="text-sm text-slate-600 font-medium">
              点击选择文件或拖拽到此处
            </p>
            <p className="text-xs text-slate-400">
              支持 PDF教材 / Word笔记 / Excel资料 / 图片
            </p>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
              onChange={handleFileSelect}
            />
          </div>

          {/* 用途 & 关联教材 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                用途
              </label>
              <select
                value={usage}
                onChange={(e) => setUsage(e.target.value)}
                className="input"
              >
                {usageOptions.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                关联教材
              </label>
              <select
                value={textbook}
                onChange={(e) => setTextbook(e.target.value)}
                className="input"
              >
                <option value="">不关联</option>
                {TEXTBOOKS.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 选中文件信息 + 上传按钮 */}
          {selectedFile && (
            <div className="bg-slate-50 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700 truncate max-w-[60%]">
                  {selectedFile.name}
                </span>
                <span className="text-xs text-slate-400">
                  {(selectedFile.size / 1024 / 1024).toFixed(1)} MB
                </span>
              </div>
              {isUploading ? (
                <div className="space-y-1">
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-500 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-brand-600">
                    上传中 {progress}%
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleStartUpload}
                  className="btn-primary w-full"
                >
                  开始上传
                </button>
              )}
            </div>
          )}
        </div>

        {/* 解析流程 */}
        <div className="card">
          <h3 className="section-title mb-3">解析流程</h3>
          <div className="flex items-center justify-between text-center">
            {["上传", "AI识别", "提取结构", "入库"].map((step, i) => (
              <div key={step} className="flex items-center gap-1">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold">
                    {i + 1}
                  </div>
                  <span className="text-xs text-slate-500 mt-1">{step}</span>
                </div>
                {i < 3 && (
                  <div className="w-6 h-0.5 bg-brand-200 mt-[-16px]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 已上传文件列表 */}
        <div className="card space-y-3">
          <h3 className="section-title">已上传文件</h3>
          {mockFiles.map((f) => (
            <div
              key={f.id}
              className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl"
            >
              <div className="mt-0.5">
                <FileText size={18} className="text-slate-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">
                  {f.name}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-400">{f.size}</span>
                  <span className="chip bg-slate-200 text-slate-600 text-[10px]">
                    {f.type}
                  </span>
                  <span className="chip bg-amber-50 text-amber-700 text-[10px]">
                    {f.usage}
                  </span>
                  <span className={statusConfig[f.status].cls + " text-[10px]"}>
                    {statusConfig[f.status].label}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition">
                  <Eye size={15} />
                </button>
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition">
                  <RefreshCw size={15} />
                </button>
                <button className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
