// 鼓励语池
export const ENCOURAGEMENTS: string[] = [
  "每记住一个知识点，都是未来讲好中国故事的一步。",
  "山水有相逢，努力不辜负。今天也要加油！",
  "千里之行，始于足下。每一道题都是通向导游证的阶梯。",
  "中华文化博大精深，你正在成为传播者。",
  "今日的积累，是明日带团讲解的底气。",
  "把每个考点当成景点来游览，旅途愉快！",
  "坚持的背影，比天赋的背影更挺拔。",
  "山高人为峰，你正在攀登。",
];

export function getDailyEncouragement(): string {
  const day = new Date().getDate();
  return ENCOURAGEMENTS[day % ENCOURAGEMENTS.length];
}
