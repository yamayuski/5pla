import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 回転寿司店のフロア（x=-3〜3, z=0〜10）。レーン lane10、醤油差し shoyu5、注文タブレット tablet3、冷蔵ショーケース case9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a83c30");
  const wall = b.mat("#d8c8b0");
  const ceil = b.mat("#7c2c24");
  b.room("ks", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c1410"), { locked: true, interactive: false });
  b.register("lane10", b.box("lane10", [0.5, 0.1, 6.0], [0.6, 0.9, 5.5], b.mat("#c8c0b0")));
  b.register("shoyu5", b.cylinder("shoyu5", 0.05, 0.2, [-0.4, 1.0, 4], b.mat("#201008")));
  b.register("tablet3", b.box("tablet3", [0.4, 0.3, 0.05], [-0.4, 1.15, 6.5], b.mat("#101830")));
  b.register("case9", b.box("case9", [1.8, 1.0, 0.5], [-2.2, 0.5, 8.5], b.mat("#c0d8e0")));
  b.sign("ks-s", ["本日の最後の一皿", "ご来店ありがとうございました"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a02818", fg: "#fff0d8" });
  b.lamp("ks", [0, 2.5, 3], "#ffe0b0", 0.1, 5, true);
  b.lamp("ks", [0, 2.5, 7], "#ffd8a0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku3", [2.2, 0, 8.4], { ...fig, cloth: "#302020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("itamae", [0, 0, 9.2], { ...fig, cloth: "#100808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
