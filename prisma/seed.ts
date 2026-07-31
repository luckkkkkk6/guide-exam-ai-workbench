// 种子数据：四科教材与章节骨架（不含具体内容，只搭结构）
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const TEXTBOOKS = [
  { code: "law", name: "政策与法律法规", order: 1 },
  { code: "business", name: "导游业务", order: 2 },
  { code: "national", name: "全国导游基础知识", order: 3 },
  { code: "local", name: "地方导游基础知识", order: 4 },
];

const CHAPTERS: Record<string, string[]> = {
  law: [
    "宪法基本知识",
    "旅游法及相关法规",
    "合同与旅游服务合同",
    "消费者权益保护法",
    "旅行社条例",
    "导游人员管理条例",
    "出入境与交通法规",
    "食品安全与卫生法规",
  ],
  business: [
    "导游服务概述",
    "导游人员",
    "导游服务礼仪",
    "导游服务程序与规范",
    "导游带团技能",
    "导游讲解技能",
    "旅游事故与突发事件处理",
    "旅行社与旅游产品",
  ],
  national: [
    "中国历史文化",
    "中国传统艺术文化",
    "中国宗教文化",
    "中国传统民俗",
    "中国饮食文化",
    "中国旅游景观",
    "中国工艺美术",
    "中国方物特产",
  ],
  local: [
    "华北地区旅游",
    "东北地区旅游",
    "华东地区旅游",
    "华中地区旅游",
    "华南地区旅游",
    "西南地区旅游",
    "西北地区旅游",
    "港澳台地区旅游",
  ],
};

async function main() {
  console.log("🌱 开始种子数据...");

  for (const tb of TEXTBOOKS) {
    const textbook = await prisma.textbook.upsert({
      where: { code: tb.code },
      update: {},
      create: tb,
    });
    console.log(`📚 教材: ${textbook.name}`);

    const chs = CHAPTERS[tb.code] || [];
    for (let i = 0; i < chs.length; i++) {
      await prisma.chapter.upsert({
        where: { id: `${tb.code}-ch-${i + 1}` },
        update: {},
        create: {
          id: `${tb.code}-ch-${i + 1}`,
          textbookId: textbook.id,
          number: `第${["一","二","三","四","五","六","七","八","九","十"][i]}章`,
          title: chs[i],
          order: i + 1,
        },
      });
    }
  }

  // 默认管理员用户
  await prisma.user.upsert({
    where: { email: "admin@guide.cn" },
    update: {},
    create: {
      email: "admin@guide.cn",
      name: "备考同学",
      examDate: new Date("2026-11-23T09:00:00+08:00"),
      dailyMinutes: 120,
      basis: "medium",
    },
  });

  console.log("✅ 种子数据完成");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
