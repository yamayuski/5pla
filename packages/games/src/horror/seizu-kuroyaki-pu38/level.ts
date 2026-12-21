import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 設計事務所の製図室（x=-3〜3, z=0〜12）。製図台 seizu, 青焼き機 aoyaki, 図面棚 zumen, 模型 mokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a9098");
  const wall = b.mat("#aab0b8");
  const ceil = b.mat("#6a7078");
  b.room("sz", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14181c"), { locked: true, interactive: false });
  b.register("seizu", b.box("seizu", [1.4, 0.9, 1.0], [-2.0, 0.45, 4], b.mat("#9aa0a0")));
  b.register("aoyaki", b.box("aoyaki", [0.8, 1.2, 0.8], [2.4, 0.6, 3.5], b.mat("#4a5a70")));
  b.register("zumen", b.box("zumen", [0.4, 1.8, 1.6], [-2.7, 0.9, 8], b.mat("#7a6a50")));
  b.register("mokei", b.box("mokei", [1.0, 0.4, 1.0], [2.2, 0.2, 8], b.mat("#c8c0a0")));
  b.sign("sz-s", ["製図室", "提出期限　明朝九時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a4a6a", fg: "#ffffff" });
  b.lamp("sz", [0, 2.8, 3.5999999999999996], "#d8ecff", 0.09, 6, true);
  b.lamp("sz", [0, 2.8, 8.399999999999999], "#d8ecff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shozu", [-1.8, 0, 9.8], { ...fig, cloth: "#303840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shozu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
