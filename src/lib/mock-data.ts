// 前端 Mock 数据：尚未接入数据库时使用，让原型可独立运行展示
export type SubjectCode = "law" | "business" | "national" | "local";

export interface MockChapter {
  id: string;
  textbookCode: SubjectCode;
  number: string;
  title: string;
  order: number;
  sections: string[];
}

export const TEXTBOOKS: { code: SubjectCode; name: string; short: string; icon: string; color: string }[] = [
  { code: "law", name: "政策与法律法规", short: "法律法规", icon: "⚖️", color: "from-rose-500 to-rose-600" },
  { code: "business", name: "导游业务", short: "导游业务", icon: "🎒", color: "from-sky-500 to-sky-600" },
  { code: "national", name: "全国导游基础知识", short: "全国基础", icon: "🏯", color: "from-amber-500 to-amber-600" },
  { code: "local", name: "地方导游基础知识", short: "地方基础", icon: "🗺️", color: "from-emerald-500 to-emerald-600" },
];

export const CHAPTERS: MockChapter[] = [
  // 法律法规
  { id: "law-1", textbookCode: "law", number: "第一章", title: "宪法基本知识", order: 1, sections: ["宪法概述", "国家制度", "公民基本权利与义务"] },
  { id: "law-2", textbookCode: "law", number: "第二章", title: "旅游法及相关法规", order: 2, sections: ["旅游法总则", "旅游者", "旅游规划和促进", "旅游经营"] },
  { id: "law-3", textbookCode: "law", number: "第三章", title: "合同与旅游服务合同", order: 3, sections: ["合同法概述", "旅游服务合同"] },
  { id: "law-4", textbookCode: "law", number: "第四章", title: "消费者权益保护法", order: 4, sections: ["消费者权利", "经营者义务"] },
  { id: "law-5", textbookCode: "law", number: "第五章", title: "旅行社条例", order: 5, sections: ["旅行社设立", "旅行社经营"] },
  { id: "law-6", textbookCode: "law", number: "第六章", title: "导游人员管理条例", order: 6, sections: ["导游人员", "导游执业"] },
  { id: "law-7", textbookCode: "law", number: "第七章", title: "出入境与交通法规", order: 7, sections: ["出入境管理", "交通法规"] },
  { id: "law-8", textbookCode: "law", number: "第八章", title: "食品安全与卫生法规", order: 8, sections: ["食品安全法", "卫生管理"] },
  // 导游业务
  { id: "biz-1", textbookCode: "business", number: "第一章", title: "导游服务概述", order: 1, sections: ["导游服务概念", "导游服务发展"] },
  { id: "biz-2", textbookCode: "business", number: "第二章", title: "导游人员", order: 2, sections: ["导游分类", "导游职责"] },
  { id: "biz-3", textbookCode: "business", number: "第三章", title: "导游服务礼仪", order: 3, sections: ["仪容礼仪", "言谈礼仪"] },
  { id: "biz-4", textbookCode: "business", number: "第四章", title: "导游服务程序与规范", order: 4, sections: ["地陪服务", "全陪服务"] },
  { id: "biz-5", textbookCode: "business", number: "第五章", title: "导游带团技能", order: 5, sections: ["团队组织", "沟通技巧"] },
  { id: "biz-6", textbookCode: "business", number: "第六章", title: "导游讲解技能", order: 6, sections: ["讲解方法", "讲解艺术"] },
  { id: "biz-7", textbookCode: "business", number: "第七章", title: "旅游事故与突发事件处理", order: 7, sections: ["事故处理", "应急预案"] },
  { id: "biz-8", textbookCode: "business", number: "第八章", title: "旅行社与旅游产品", order: 8, sections: ["旅行社业务", "旅游产品"] },
  // 全国基础
  { id: "nat-1", textbookCode: "national", number: "第一章", title: "中国历史文化", order: 1, sections: ["朝代更迭", "思想文化"] },
  { id: "nat-2", textbookCode: "national", number: "第二章", title: "中国传统艺术文化", order: 2, sections: ["书法绘画", "戏曲音乐"] },
  { id: "nat-3", textbookCode: "national", number: "第三章", title: "中国宗教文化", order: 3, sections: ["佛教", "道教", "伊斯兰教", "基督教"] },
  { id: "nat-4", textbookCode: "national", number: "第四章", title: "中国传统民俗", order: 4, sections: ["节庆民俗", "民间信仰"] },
  { id: "nat-5", textbookCode: "national", number: "第五章", title: "中国饮食文化", order: 5, sections: ["八大菜系", "茶酒文化"] },
  { id: "nat-6", textbookCode: "national", number: "第六章", title: "中国旅游景观", order: 6, sections: ["自然景观", "人文景观"] },
  { id: "nat-7", textbookCode: "national", number: "第七章", title: "中国工艺美术", order: 7, sections: ["陶瓷", "织绣", "雕刻"] },
  { id: "nat-8", textbookCode: "national", number: "第八章", title: "中国方物特产", order: 8, sections: ["名优特产", "地理标志"] },
  // 地方基础
  { id: "loc-1", textbookCode: "local", number: "第一章", title: "华北地区旅游", order: 1, sections: ["北京", "天津", "河北", "山西", "内蒙古"] },
  { id: "loc-2", textbookCode: "local", number: "第二章", title: "东北地区旅游", order: 2, sections: ["辽宁", "吉林", "黑龙江"] },
  { id: "loc-3", textbookCode: "local", number: "第三章", title: "华东地区旅游", order: 3, sections: ["上海", "江苏", "浙江", "安徽", "福建", "江西", "山东"] },
  { id: "loc-4", textbookCode: "local", number: "第四章", title: "华中地区旅游", order: 4, sections: ["河南", "湖北", "湖南"] },
  { id: "loc-5", textbookCode: "local", number: "第五章", title: "华南地区旅游", order: 5, sections: ["广东", "广西", "海南"] },
  { id: "loc-6", textbookCode: "local", number: "第六章", title: "西南地区旅游", order: 6, sections: ["重庆", "四川", "贵州", "云南", "西藏"] },
  { id: "loc-7", textbookCode: "local", number: "第七章", title: "西北地区旅游", order: 7, sections: ["陕西", "甘肃", "青海", "宁夏", "新疆"] },
  { id: "loc-8", textbookCode: "local", number: "第八章", title: "港澳台地区旅游", order: 8, sections: ["香港", "澳门", "台湾"] },
];

export function chaptersOf(code: SubjectCode) {
  return CHAPTERS.filter((c) => c.textbookCode === code);
}

// 示例题目（用于刷题界面展示）
export interface MockQuestion {
  id: string;
  type: "single" | "multiple" | "judge";
  stem: string;
  options: { label: string; text: string }[];
  answer: string[];
  analysis: string;
  difficulty: number;
}

export const SAMPLE_QUESTIONS: MockQuestion[] = [
  {
    id: "q1",
    type: "single",
    stem: "我国《旅游法》自（）起施行。",
    options: [
      { label: "A", text: "2013年4月25日" },
      { label: "B", text: "2013年10月1日" },
      { label: "C", text: "2014年1月1日" },
      { label: "D", text: "2013年7月1日" },
    ],
    answer: ["B"],
    analysis: "《中华人民共和国旅游法》于2013年4月25日通过，自2013年10月1日起施行。",
    difficulty: 3,
  },
  {
    id: "q2",
    type: "multiple",
    stem: "下列属于旅游者权利的有（）。",
    options: [
      { label: "A", text: "自主选择权" },
      { label: "B", text: "知悉真情权" },
      { label: "C", text: "要求履约权" },
      { label: "D", text: "依法求偿权" },
    ],
    answer: ["A", "B", "C", "D"],
    analysis: "《旅游法》规定旅游者享有自主选择权、知悉真情权、要求履约权、依法求偿权等。",
    difficulty: 4,
  },
  {
    id: "q3",
    type: "judge",
    stem: "导游人员进行导游活动时，应当佩戴导游证。",
    options: [
      { label: "A", text: "正确" },
      { label: "B", text: "错误" },
    ],
    answer: ["A"],
    analysis: "依据《导游人员管理条例》，导游人员进行导游活动时应当佩戴导游证。",
    difficulty: 2,
  },
  {
    id: "q4",
    type: "single",
    stem: "中国佛教四大名山中，位于山西的是（）。",
    options: [
      { label: "A", text: "五台山" },
      { label: "B", text: "峨眉山" },
      { label: "C", text: "普陀山" },
      { label: "D", text: "九华山" },
    ],
    answer: ["A"],
    analysis: "五台山位于山西，为文殊菩萨道场；峨眉山在四川、普陀山在浙江、九华山在安徽。",
    difficulty: 3,
  },
];

// 导游词示例
export interface MockGuideScript {
  id: string;
  region: string;
  scenicSpot: string;
  summary: string;
}

export const GUIDE_SCRIPTS: MockGuideScript[] = [
  { id: "g1", region: "北京", scenicSpot: "故宫", summary: "明清两代皇宫，世界文化遗产。" },
  { id: "g2", region: "北京", scenicSpot: "天坛", summary: "明清皇帝祭天祈谷的场所。" },
  { id: "g3", region: "陕西", scenicSpot: "秦始皇兵马俑", summary: "世界第八大奇迹。" },
  { id: "g4", region: "四川", scenicSpot: "九寨沟", summary: "人间仙境，童话世界。" },
  { id: "g5", region: "浙江", scenicSpot: "西湖", summary: "江南忆，最忆是杭州。" },
  { id: "g6", region: "安徽", scenicSpot: "黄山", summary: "五岳归来不看山，黄山归来不看岳。" },
];
