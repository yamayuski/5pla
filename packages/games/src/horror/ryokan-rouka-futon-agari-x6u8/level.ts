import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古旅館の二階客室と廊下（x=-3〜3, z=0〜14）。布団 futon, 枕 makura, 行灯 andon, 宿泊札 fuda, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a38");
  const wall = b.mat("#6a5a44");
  const ceil = b.mat("#201810");
  b.room("rf", [0, 0, 7.0], 6, 14, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("futon", b.box("futon", [1.2, 0.3, 2.0], [-1.8, 0.15, 3.5], b.mat("#c0b8d0")));
  b.register("makura", b.box("makura", [0.4, 0.15, 0.3], [2.4, 0.08, 5.5], b.mat("#e8e0d0")));
  b.register("andon", b.box("andon", [0.3, 0.5, 0.3], [-2.4, 0.25, 9.5], b.mat("#d8b060")));
  b.register("fuda", b.box("fuda", [0.3, 0.4, 0.04], [2.9, 1.6, 11], b.mat("#d8c898")));
  b.sign("rf-s", ["廊下", "本日の宿泊　なし"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#34281c", fg: "#ffe8c0" });
  b.lamp("rf", [0, 2.5, 4.2], "#ffd8a0", 0.09, 6, true);
  b.lamp("rf", [0, 2.5, 9.799999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryokan-hito", [1.6, 0, 11.4], { ...fig, cloth: "#14100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryokan-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
