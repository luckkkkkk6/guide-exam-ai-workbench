# 全国导游资格考试 AI 智能备考工作台 — 实现说明

> 产品原型 + 数据库结构设计 · 第一阶段（MVP）

---

## 一、项目概览

| 维度 | 内容 |
|------|------|
| 项目名称 | 全国导游资格考试 AI 智能备考工作台 |
| 定位 | AI 陪伴式备考 + 知识管理 + 题库训练 + 面试训练 一体化学习工作台 |
| 技术栈 | Next.js 14 (App Router) + TypeScript + Tailwind CSS + Prisma + SQLite |
| 端形态 | 移动端优先的响应式 Web 应用，手机浏览器可访问 |
| 当前阶段 | **MVP 原型 + 数据库结构设计完成**，页面骨架已搭建，内容待填充 |

---

## 二、技术架构

```
┌─────────────────────────────────────────────┐
│            浏览器（移动端优先）               │
└───────────────┬─────────────────────────────┘
                │ HTTPS
┌───────────────▼─────────────────────────────┐
│         Next.js 14 (App Router)             │
│  ┌──────────┬──────────┬────────────────┐  │
│  │ RSC 页面  │ Client  │ Route Handlers  │  │
│  │ (SSG)    │ 交互组件 │  (API 桩)       │  │
│  └──────────┴──────────┴────────────────┘  │
│         Zustand (前端状态)                   │
│         Tailwind CSS (样式)                 │
└───────────────┬─────────────────────────────┘
                │
       ┌────────┴────────┐
       │   Prisma ORM     │
       └────────┬────────┘
                │
       ┌────────┴────────┐
       │  SQLite (MVP)    │  → 可平滑迁移 PostgreSQL/MySQL
       └─────────────────┘
```

### 选型理由

- **Next.js 14 App Router**：SSG 静态生成保证加载速度；Server/Client 组件分离让原型可演进为全栈应用
- **TypeScript**：类型安全，适合包含大量实体关系的数据模型
- **Tailwind CSS**：原子化样式，移动端响应式开发效率高
- **Prisma + SQLite**：MVP 阶段零配置，schema 即文档，后续切 PostgreSQL 只需改 datasource
- **Zustand**：轻量状态管理，处理学习进度、倒计时、抽屉等前端状态

---

## 三、项目结构

```
guide-exam/
├── prisma/
│   ├── schema.prisma       # 完整数据库结构（16 个模型）
│   └── seed.ts             # 种子数据：4 本教材 × 8 章
├── src/
│   ├── app/                # Next.js App Router 路由
│   │   ├── layout.tsx      # 根布局 + 侧边抽屉
│   │   ├── page.tsx        # 首页 Dashboard
│   │   ├── study/          # 笔试学习模块
│   │   │   ├── page.tsx                     # 4 本教材入口
│   │   │   └── [subject]/                   # 科目首页（8 章列表）
│   │   │       └── [chapterId]/              # 章节详情（5 个 Tab）
│   │   ├── quiz/           # AI 题库模块
│   │   │   ├── page.tsx                     # 题库首页（5 种模式）
│   │   │   ├── practice/                    # 随机/专项练习
│   │   │   ├── exam/                        # 模拟考试（限时）
│   │   │   ├── wrong/                       # 错题本（AI 薄弱分析）
│   │   │   └── favorites/                   # 收藏题
│   │   ├── knowledge/      # 知识整理中心
│   │   ├── plan/           # 学习计划系统（90/60/30 天）
│   │   ├── interview/      # 面试训练
│   │   │   ├── page.tsx                     # 面试入口
│   │   │   └── sim/                         # AI 模拟面试（聊天式）
│   │   ├── scripts/        # 导游词库
│   │   │   ├── page.tsx                     # 按地区分组
│   │   │   └── [id]/                        # 导游词详情
│   │   ├── stats/          # 学习数据（图表）
│   │   ├── assistant/      # AI 学习助手
│   │   └── admin/          # 内容管理后台
│   │       ├── page.tsx                     # 后台首页
│   │       ├── upload/                      # 文件上传（OCR/解析流程）
│   │       ├── ai-process/                  # AI 处理管理
│   │       ├── review/                      # 内容审核
│   │       └── knowledge/                   # 知识库树形管理
│   ├── components/          # 可复用组件
│   │   ├── SideDrawer.tsx   # 左侧抽屉菜单
│   │   ├── TopBar.tsx       # 顶部导航条
│   │   ├── Countdown.tsx    # 考试倒计时
│   │   ├── StatCard.tsx     # 统计卡片
│   │   ├── KnowledgeTree.tsx # 知识树组件
│   │   └── Mindmap.tsx      # SVG 思维导图
│   ├── lib/
│   │   ├── utils.ts         # cn() formatDate() daysUntil()
│   │   ├── mock-data.ts     # 原型 Mock 数据
│   │   └── encouragements.ts # 每日鼓励语
│   └── store/
│       └── app-store.ts    # Zustand 全局状态
└── package.json
```

---

## 四、数据库结构设计

共 **16 个模型**，覆盖 PRD 中所有实体关系。

### 4.1 ER 关系总览

```
User ──┬── LearningProgress ── Chapter ── Textbook
       │                         │
       ├── DailyTask ── StudyPlan │
       │                         ├── Section ── KnowledgePoint
       ├── QuestionLog ─ Question│                  │
       │                         │                  └── (关联 Question)
       ├── WrongQuestion ────────┤
       │                         ├── Mindmap
       ├── Favorite ─────────────┘
       │
       ├── UserNote
       ├── InterviewSession ── GuideScript
       │       └── ChatLog
       └── ChatLog (AI 助手对话)

UploadFile ──? Textbook
ContentReview (独立审核记录)
```

### 4.2 模型清单

| # | 模型 | 说明 | PRD 对应章节 |
|---|------|------|------------|
| 1 | **User** | 用户，含考试日期/每日学习时间/基础等级 | 一、三 |
| 2 | **Textbook** | 教材（4 本：法律法规/导游业务/全国基础/地方基础） | 五 |
| 3 | **Subject** | 科目（教材下设多个科目，可扩展） | 五 |
| 4 | **Chapter** | 章节（每本教材 8 章） | 五 |
| 5 | **Section** | 小节 | 六 |
| 6 | **KnowledgePoint** | 知识点（含重要程度/高频/易错/数字考点/AI总结/口诀） | 五-2、五-4 |
| 7 | **Question** | 题目（单选/多选/判断/填空，含解析/来源/难度） | 八 |
| 8 | **QuestionLog** | 答题记录（每次作答的日志） | 八 |
| 9 | **WrongQuestion** | 错题（错误次数/原因/关联知识点/是否已解决） | 九 |
| 10 | **Favorite** | 收藏题 | 八 |
| 11 | **StudyPlan** | 学习计划（90/60/30 天，含 AI 生成内容） | 十 |
| 12 | **DailyTask** | 每日任务 | 三、十 |
| 13 | **LearningProgress** | 学习进度（章节级别，状态/百分比/时长） | 三 |
| 14 | **Mindmap** | 思维导图（JSON 结构 + 图片 URL） | 五-3 |
| 15 | **GuideScript** | 导游词（地区/景点/正文/重点/结构/历史） | 十一-1 |
| 16 | **InterviewSession** | AI 面试会话（四维评分 + 建议） | 十一-2 |
| 17 | **ChatLog** | AI 对话日志（学习助手 + 面试消息） | 十一-2、十二 |
| 18 | **UserNote** | 用户个人笔记（含解析状态/知识卡片） | 七 |
| 19 | **UploadFile** | 上传文件（含 AI 解析状态） | 六、十三 |
| 20 | **ContentReview** | 内容审核记录（新旧值对比） | 十三 |

### 4.3 知识库层级结构

```
Textbook（教材）
  └─ Subject（科目）
      └─ Chapter（章节）
          └─ Section（小节）
              └─ KnowledgePoint（知识点）
                  ├─ Question（关联题目）
                  │   ├─ QuestionLog（答题记录）
                  │   ├─ WrongQuestion（错题）
                  │   └─ Favorite（收藏）
                  └─ WrongQuestion.ref（错题关联知识点）
```

> **优先级规则**（PRD 第七章）：`UserNote > Question(真题) > Textbook > AI扩展`
> 在 `UserNote.priority` 字段中维护（1-3）。

---

## 五、功能模块对照表

| PRD 模块 | 路由 | 状态 | 说明 |
|----------|------|------|------|
| 首页 Dashboard | `/` | ✅ | 倒计时 + 鼓励语 + 今日任务 + 统计 + 快捷入口 |
| 笔试学习·入口 | `/study` | ✅ | 4 本教材卡片 |
| 笔试学习·科目 | `/study/[subject]` | ✅ | 8 章列表 + 进度条 |
| 笔试学习·章节 | `/study/[subject]/[chapterId]` | ✅ | 5 Tab：框架/知识点/思维导图/记忆/练习 |
| 知识框架 | （章节 Tab 1） | ✅ | KnowledgeTree 递归树形组件 |
| 知识点总结 | （章节 Tab 2） | ✅ | 卡片 + ⭐重要程度 + 标签 |
| 思维导图 | （章节 Tab 3） | ✅ | SVG 放射状 Mindmap 组件 |
| AI 记忆助手 | （章节 Tab 4） | ✅ | 口诀/联想/对比/故事 4 种记忆法 |
| 章节练习入口 | （章节 Tab 5） | ✅ | 关联题库 + 跳转练习 |
| AI 题库 | `/quiz` | ✅ | 5 种模式入口 |
| 练习 | `/quiz/practice` | ✅ | 逐题作答 + 即时解析 + 收藏 + 错题 |
| 模拟考试 | `/quiz/exam` | ✅ | 限时 + 答题卡 + 统一批改 |
| 错题本 | `/quiz/wrong` | ✅ | AI 薄弱分析 + 错题列表 |
| 收藏题 | `/quiz/favorites` | ✅ | 收藏列表 |
| 知识整理中心 | `/knowledge` | ✅ | 知识库树 + 笔记导入入口 + 优先级说明 |
| 学习计划 | `/plan` | ✅ | 90/60/30 天 + 表单 + AI 生成 |
| 面试训练入口 | `/interview` | ✅ | 导游词库 + AI 模拟面试 |
| 导游词库 | `/scripts` | ✅ | 按地区分组 |
| 导游词详情 | `/scripts/[id]` | ✅ | 正文/重点/结构/历史 |
| AI 模拟面试 | `/interview/sim` | ✅ | 聊天式 + 四维评分 + 建议 |
| AI 学习助手 | `/assistant` | ✅ | 聊天式 + 快捷问题 |
| 学习数据 | `/stats` | ✅ | 柱状图 + 科目正确率 + 热力图 |
| 后台首页 | `/admin` | ✅ | 4 功能入口 + 统计 |
| 资料管理 | `/admin/upload` | ✅ | 拖拽上传 + 用途/教材选择 + 解析流程 |
| AI 处理管理 | `/admin/ai-process` | ✅ | 解析结果/生成内容/发布 三 Tab |
| 内容审核 | `/admin/review` | ✅ | 类型筛选 + 新旧值对比 + 通过/驳回 |
| 知识库管理 | `/admin/knowledge` | ✅ | 树形展开 + 编辑/新增/删除 |

---

## 六、关键设计决策

### 6.1 为什么用 Mock 数据而非真实数据库连接？
MVP 原型阶段优先验证产品形态与交互流程。所有页面使用 `src/lib/mock-data.ts` 中的 Mock 数据，保证原型可独立运行、可部署、可演示。数据库 Schema 已完整设计，后续接入只需：
1. 运行 `npx prisma db push` 创建表
2. 在页面中将 Mock 调用替换为 Prisma 查询

### 6.2 为什么 Server Component + Client Component 混用？
- **Server Component**（如章节详情页）：负责数据获取、SEO、静态生成
- **Client Component**（如 Tab 切换、聊天、答题）：负责交互
- `TopBar`、`SideDrawer` 等含交互的组件为 Client，可在 Server 页面中渲染

### 6.3 思维导图为什么用 SVG 而非第三方库？
- 零依赖，构建体积小
- 可直接保存为图片（`<svg>` → PNG）
- MVP 阶段结构简单，SVG 足够表达放射状结构
- 后续可替换为 D3.js 或 mermaid

### 6.4 AI 接口如何预留？
所有 AI 功能（知识总结、记忆口诀、思维导图、题目解析、面试评分、学习计划生成）当前用 Mock 数据模拟。接入真实 AI 时：
- 在 `src/app/api/` 下创建 Route Handler
- 调用 OpenAI / 通义千问等 API
- 前端将 Mock 调用替换为 fetch 请求

---

## 七、运行方式

```bash
# 安装依赖
pnpm install

# 生成 Prisma Client
pnpm db:generate

# （可选）初始化数据库 + 种子数据
pnpm db:push
npx tsx prisma/seed.ts

# 开发模式
pnpm dev          # http://localhost:3000

# 生产构建
pnpm build
pnpm start        # http://localhost:3000
```

---

## 八、后续演进路线

| 阶段 | 目标 |
|------|------|
| **当前（MVP）** | 原型骨架 + 数据库设计 ✅ |
| 第二阶段 | 接入真实数据库 + AI API + 文件上传/OCR |
| 第三阶段 | 知识库内容填充 + 题库录入 |
| 第四阶段 | 用户系统 + 学习数据持久化 |
| 商业化 | VIP 系统 / AI 面试陪练 / 高级题库 / 学习社群 |
