import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の無人コインパーキング（x=-3.5〜3.5, z=0〜12）。精算機 seisan, 車止め kuruma, フェンス fensu, 看板柱 kanban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6068");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#2a2e32");
  b.room("kp", [0, 0, 6.0], 7, 12, 3.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020203"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.6, 1.5, 0.5], [-2.6, 0.75, 3], b.mat("#8a9098")));
  b.register("kuruma", b.box("kuruma", [1.8, 0.3, 0.3], [1, 0.15, 5.5], b.mat("#d0c060")));
  b.register("fensu", b.box("fensu", [3.0, 1.6, 0.05], [-2.0, 0.8, 8], b.mat("#4a5058")));
  b.register("kanban", b.box("kanban", [0.2, 2.4, 0.2], [2.8, 1.2, 9.5], b.mat("#707880")));
  b.sign("kp-s", ["駐車場", "ご利用料金　最大　1,200円"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203040", fg: "#d0f0ff" });
  b.lamp("kp", [0, 3.3, 3.5999999999999996], "#d0e0f0", 0.09, 6, true);
  b.lamp("kp", [0, 3.3, 8.399999999999999], "#d0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kp-hito", [0.0, 0, 10.4], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kp-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
