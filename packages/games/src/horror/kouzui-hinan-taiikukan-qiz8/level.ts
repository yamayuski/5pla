import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の体育館避難所（x=-3〜3, z=0〜12）。名簿 meibo, 毛布 moufu, 懐中ラジオ radio, 水位表 suii, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#7a7a70");
  const ceil = b.mat("#2c2c26");
  b.room("kh", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("meibo", b.box("meibo", [0.5, 0.05, 0.35], [-1.8, 0.8, 3], b.mat("#e0dcc8")));
  b.register("moufu", b.box("moufu", [1.6, 0.3, 0.7], [2.2, 0.15, 5], b.mat("#506080")));
  b.register("radio", b.box("radio", [0.3, 0.2, 0.15], [-2.4, 0.9, 7.5], b.mat("#303030")));
  b.register("suii", b.box("suii", [0.1, 1.2, 0.4], [2.9, 1.4, 9.5], b.mat("#d8d0a0")));
  b.sign("kh-s", ["体育館", "避難所　収容 三十七名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3a4048", fg: "#e8f0f8" });
  b.lamp("kh", [0, 3.1999999999999997, 3.5999999999999996], "#d8e0e8", 0.09, 6, true);
  b.lamp("kh", [0, 3.1999999999999997, 8.399999999999999], "#d8e0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hinan-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#1a1c20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinan-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
