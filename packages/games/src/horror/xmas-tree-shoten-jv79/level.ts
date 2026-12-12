import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 商店街のツリー広場とアーケード（x=-3〜3, z=0〜12）。ツリー tree, 点灯盤 tentou, 案内板 annai, ベンチ bench, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304050");
  const wall = b.mat("#404c58");
  const ceil = b.mat("#141c24");
  b.room("xm", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("tree", b.box("tree", [1.4, 2.6, 1.4], [0, 1.3, 6], b.mat("#1c4028")));
  b.register("tentou", b.box("tentou", [0.6, 1.0, 0.3], [-2.5, 0.5, 3], b.mat("#505858")));
  b.register("annai", b.box("annai", [0.8, 1.4, 0.1], [2.8, 0.7, 4.5], b.mat("#304860")));
  b.register("bench", b.box("bench", [1.4, 0.4, 0.5], [2.3, 0.2, 8.5], b.mat("#6a5038")));
  b.sign("xm-s", ["ツリー広場", "点灯　二十二時まで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203040", fg: "#ffe0e0" });
  b.lamp("xm", [0, 3.1999999999999997, 3.5999999999999996], "#ff9080", 0.09, 6, true);
  b.lamp("xm", [0, 3.1999999999999997, 8.399999999999999], "#ff9080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("santa-hito", [0.0, 0, 10.5], { ...fig, cloth: "#a02020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("santa-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
