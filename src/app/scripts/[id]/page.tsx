import { notFound } from "next/navigation";
import Link from "next/link";
import { Mic, BookOpen, Lightbulb, Layers, History } from "lucide-react";
import TopBar from "@/components/TopBar";
import { GUIDE_SCRIPTS } from "@/lib/mock-data";

export function generateStaticParams() {
  return GUIDE_SCRIPTS.map((s) => ({ id: s.id }));
}

const SCRIPT_DETAIL: Record<string, {
  content: string;
  keyPoints: string[];
  structure: string[];
  background: string;
}> = {
  g1: {
    content:
      "各位游客朋友，大家好！欢迎来到北京故宫。故宫，又称紫禁城，是明清两代的皇家宫殿，始建于明永乐四年（1406年），历时14年建成。它是世界上现存规模最大、保存最为完整的木质结构古建筑群。故宫占地面积约72万平方米，建筑面积约15万平方米，有大小宫殿七十多座，房屋九千余间。整座宫殿沿中轴线对称布局，分为外朝和内廷两部分。外朝以太和殿、中和殿、保和殿三大殿为中心，是国家举行大典礼的地方；内廷以乾清宫、交泰殿、坤宁宫为中心，是皇帝和皇后居住的正宫。1961年，故宫被列为第一批全国重点文物保护单位；1987年，被联合国教科文组织列入世界文化遗产名录。现在，请大家随我步入午门，一起领略这座宏伟宫殿的魅力。",
    keyPoints: [
      "建成时间：明永乐十八年（1420年）",
      "面积：占地72万平方米",
      "世界遗产：1987年列入世界文化遗产",
      "中轴线对称布局：外朝+内廷",
    ],
    structure: [
      "开场问候与欢迎语",
      "概述（名称、地位、始建时间）",
      "建筑规模（面积、宫殿数）",
      "布局介绍（外朝、内廷）",
      "历史文化价值",
      "引导游客进入",
    ],
    background:
      "故宫始建于明永乐四年（1406年），由明成祖朱棣下令修建。此前明朝首都设在南京，朱棣登基后决定迁都北京，因此兴建紫禁城作为皇宫。工程动用了全国十万工匠和百万民工，历时14年建成。此后明清两代共有24位皇帝在此居住和执政，直至1924年溥仪被逐出宫禁。1925年故宫博物院成立，对外开放。",
  },
  g2: {
    content:
      "各位游客朋友，大家好！欢迎来到天坛公园。天坛是明清两代皇帝祭天祈谷的场所，建于明永乐十八年（1420年），占地面积约273万平方米，是故宫的四倍。天坛分为内坛和外坛两部分，主要建筑集中在内坛。南有圜丘坛，北有祈年殿，中间以丹陛桥相连。祈年殿是天坛的标志性建筑，高38米，三重檐攒尖顶，全部为木结构，不用一根铁钉。圜丘坛是皇帝冬至日祭天的地方，其设计暗含'天圆地方'的宇宙观。天坛于1998年被列入世界文化遗产名录。",
    keyPoints: [
      "始建：明永乐十八年（1420年）",
      "面积：273万平方米",
      "核心建筑：祈年殿、圜丘坛",
      "世界遗产：1998年",
    ],
    structure: ["开场问候", "概述（性质、始建）", "面积与规模", "核心建筑介绍", "文化内涵", "结语"],
    background:
      "天坛建于明永乐十八年，与紫禁城同时建成。明初天地合祭，至明嘉靖九年（1530年）实行天地分祭，在北郊另建地坛。天坛的布局体现了古人'天圆地方'的宇宙观和'天人合一'的哲学思想。",
  },
  g3: {
    content:
      "各位游客朋友，大家好！欢迎来到秦始皇兵马俑博物馆。兵马俑位于陕西省西安市临潼区，是秦始皇陵的陪葬坑，被誉为'世界第八大奇迹'。1974年当地农民打井时偶然发现，此后经过考古发掘，先后发现了一号、二号、三号三个兵马俑坑。其中一号坑最大，东西长230米，南北宽62米，面积达14260平方米，内有陶俑陶马约6000件。兵马俑排列成军阵，按照兵种分为将军俑、军吏俑、骑兵俑、步兵俑等，每个陶俑面部表情各异，栩栩如生。1987年，秦始皇陵及兵马俑坑被列入世界文化遗产名录。",
    keyPoints: ["发现时间：1974年", "三个坑：一号坑最大", "陶俑约6000件", "世界遗产：1987年"],
    structure: ["欢迎语", "发现过程", "坑位介绍", "陶俑类型与特点", "文化价值", "引导参观"],
    background:
      "秦始皇兵马俑是秦始皇陵的陪葬坑，修建于公元前246年至公元前208年。秦始皇统一六国后，为在死后继续统帅天下而修建陵墓，兵马俑即为其地下御林军。1974年3月，临潼县西杨村农民在打井时发现了陶俑残片，由此揭开了这一考古奇迹的序幕。",
  },
  g4: {
    content:
      "各位游客朋友，大家好！欢迎来到九寨沟风景名胜区。九寨沟位于四川省阿坝藏族羌族自治州九寨沟县，因沟内有九个藏族村寨而得名。景区总面积约720平方公里，有'人间仙境、童话世界'之美誉。沟内分布着大小湖泊（海子）100多个，瀑布17处，其中诺日朗瀑布宽270米，是中国最宽的瀑布之一。九寨沟的水色彩斑斓、清澈见底，被誉为九寨沟的灵魂。1992年，九寨沟被列入世界自然遗产名录。",
    keyPoints: ["位置：四川阿坝州", "面积：720平方公里", "海子100+，瀑布17处", "世界自然遗产：1992年"],
    structure: ["欢迎与概述", "名称由来", "自然景观（海子、瀑布）", "水色特色", "遗产价值", "游览引导"],
    background:
      "九寨沟原名中羊峒，又称翠海，属高山峡谷地貌。景区内居住着藏族同胞，形成了独特的藏族文化。九寨沟的形成与地质运动和冰川活动有关，经过数百万年的演化形成了如今钙华地貌和湖泊群。",
  },
  g5: {
    content:
      "各位游客朋友，大家好！欢迎来到杭州西湖。西湖位于浙江省杭州市西部，三面环山，一面临城，面积约6.39平方公里。西湖之美，美在自然与人文的和谐统一。苏堤春晓、曲院风荷、平湖秋月、断桥残雪等'西湖十景'闻名遐迩。白堤和苏堤分别由唐代白居易和宋代苏东坡主持修建。2011年，杭州西湖文化景观被列入世界文化遗产名录。",
    keyPoints: ["面积：6.39平方公里", "西湖十景", "白堤·苏堤", "世界文化遗产：2011年"],
    structure: ["欢迎语", "地理位置与面积", "十景介绍", "堤与桥", "文化价值", "引导"],
    background:
      "西湖古称钱塘湖，最初是钱塘江的一个浅海湾，后因泥沙淤积形成内湖。唐代以来，白居易、苏轼等文人墨客在此为官，疏浚湖泊，修建堤坝，留下大量诗文。西湖因此成为中国文化与自然完美融合的代表。",
  },
  g6: {
    content:
      "各位游客朋友，大家好！欢迎来到黄山风景区。黄山位于安徽省黄山市，原名黟山，因传说轩辕黄帝在此炼丹而改名黄山。黄山以奇松、怪石、云海、温泉'四绝'著称于世。明代旅行家徐霞客曾两次登临黄山，留下'五岳归来不看山，黄山归来不看岳'的千古名句。黄山有72峰，最高峰莲花峰海拔1864米。1990年，黄山被列入世界文化与自然双重遗产名录。",
    keyPoints: ["四绝：奇松、怪石、云海、温泉", "72峰", "莲花峰1864m", "双重遗产：1990年"],
    structure: ["欢迎与概述", "名称由来", "四绝介绍", "名峰与高度", "文化价值", "游览引导"],
    background:
      "黄山地质以花岗岩为主体，经过亿万年风化剥蚀形成奇峰怪石。黄山松生长在岩石缝隙中，形态奇特，迎客松已成为黄山标志。黄山云海是低空水汽凝结现象，四季皆可出现，以冬季最壮观。",
  },
};

export default function ScriptDetailPage({ params }: { params: { id: string } }) {
  const script = GUIDE_SCRIPTS.find((s) => s.id === params.id);
  if (!script) notFound();

  const detail = SCRIPT_DETAIL[script.id] || SCRIPT_DETAIL["g1"];

  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title={script.scenicSpot} />
      <div className="max-w-md mx-auto px-4 py-4 space-y-4">
        {/* header */}
        <div className="card bg-gradient-to-br from-brand-500 to-brand-700 text-white">
          <p className="text-sm opacity-90">{script.region}</p>
          <h2 className="text-2xl font-bold mt-1">{script.scenicSpot}</h2>
          <p className="text-sm opacity-80 mt-2">{script.summary}</p>
          <Link
            href={`/interview/sim?script=${script.id}`}
            className="btn bg-white text-brand-600 hover:bg-brand-50 mt-4 w-full"
          >
            <Mic className="h-4 w-4" /> 开始背诵模拟
          </Link>
        </div>

        {/* full script */}
        <div className="card">
          <div className="flex items-center gap-1.5 mb-2">
            <BookOpen className="h-4 w-4 text-brand-600" />
            <h3 className="section-title">标准导游词</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">{detail.content}</p>
        </div>

        {/* key points */}
        <div className="card">
          <div className="flex items-center gap-1.5 mb-3">
            <Lightbulb className="h-4 w-4 text-amber-500" />
            <h3 className="section-title">背诵重点</h3>
          </div>
          <ul className="space-y-2">
            {detail.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                <span className="text-amber-500 font-bold shrink-0">{i + 1}.</span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* structure */}
        <div className="card">
          <div className="flex items-center gap-1.5 mb-3">
            <Layers className="h-4 w-4 text-brand-600" />
            <h3 className="section-title">讲解结构</h3>
          </div>
          <div className="space-y-1.5">
            {detail.structure.map((step, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-medium shrink-0">
                  {i + 1}
                </span>
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* background */}
        <div className="card">
          <div className="flex items-center gap-1.5 mb-3">
            <History className="h-4 w-4 text-slate-500" />
            <h3 className="section-title">历史背景</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">{detail.background}</p>
        </div>
      </div>
    </div>
  );
}
