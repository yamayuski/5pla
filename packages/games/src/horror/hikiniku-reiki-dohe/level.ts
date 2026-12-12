import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 加工センターの冷蔵室（x=-3〜3, z=0〜12）。吊り下げレール rail, 温度記録板 kiroku, 計量台 keiryo, 冷気ダクト duct, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8b8c0");
  const wall = b.mat("#c0d0d8");
  const ceil = b.mat("#586870");
  b.room("hk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a1014"), { locked: true, interactive: false });
  b.register("rail", b.box("rail", [0.1, 0.1, 6.0], [0, 3.0, 5], b.mat("#909898")));
  b.register("kiroku", b.box("kiroku", [0.6, 0.5, 0.1], [-2.8, 1.5, 3], b.mat("#e0e0d0")));
  b.register("keiryo", b.box("keiryo", [1.0, 0.9, 0.7], [2.3, 0.45, 5.5], b.mat("#a0a8a8")));
  b.register("duct", b.box("duct", [0.8, 0.5, 0.8], [-2.4, 3.0, 8], b.mat("#788890")));
  b.sign("hk-s", ["冷蔵室", "庫内　マイナス二十度"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#587078", fg: "#f0fcff" });
  b.lamp("hk", [0, 3.1999999999999997, 3.5999999999999996], "#d8f0ff", 0.09, 6, true);
  b.lamp("hk", [0, 3.1999999999999997, 8.399999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("eda-hito", [1.6, 0, 9.5], { ...fig, cloth: "#a89090", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("eda-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
