import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 民宿の玄関と廊下（x=-2〜2, z=0〜14）。黒電話 denwa, 下駄箱 geta, 宿帳 yadochou, 柱時計 tokei, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6040");
  const wall = b.mat("#8a7050");
  const ceil = b.mat("#3a2810");
  b.room("dr", [0, 0, 7.0], 4, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030201"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.4, 0.3, 0.3], [-1.5, 0.9, 3], b.mat("#101010")));
  b.register("geta", b.box("geta", [1.2, 0.5, 0.4], [1.5, 0.25, 6], b.mat("#6a4a28")));
  b.register("yadochou", b.box("yadochou", [0.4, 0.1, 0.3], [-1.5, 0.9, 9], b.mat("#e8e0c8")));
  b.register("tokei", b.box("tokei", [0.4, 0.8, 0.3], [1.7, 0.9, 12], b.mat("#4a2a10")));
  b.sign("dr-s", ["玄関", "ご宿泊の方は　宿帳に　ご記入を"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#503018", fg: "#ffe0a8" });
  b.lamp("dr", [0, 2.5999999999999996, 4.2], "#ffd090", 0.09, 6, true);
  b.lamp("dr", [0, 2.5999999999999996, 9.799999999999999], "#ffd090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dr-hito", [0.0, 0, 12.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dr-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
