import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 介護施設の夜間廊下とナースステーション（x=-2〜2, z=0〜13）。コール表示盤 hyouji, 車椅子 kurumaisu, 配薬カート cart, 十二号室の扉 room12, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0bca8");
  const wall = b.mat("#d0ccb8");
  const ceil = b.mat("#58543c");
  b.room("so", [0, 0, 6.5], 4, 13, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("hyouji", b.box("hyouji", [0.8, 0.5, 0.1], [-1.9, 1.8, 3], b.mat("#202020")));
  b.register("kurumaisu", b.box("kurumaisu", [0.6, 0.9, 0.6], [1.3, 0.45, 5], b.mat("#404858")));
  b.register("cart", b.box("cart", [0.6, 1.0, 0.5], [-1.4, 0.5, 8], b.mat("#a0a0a0")));
  b.register("room12", b.box("room12", [0.1, 2.0, 0.9], [1.95, 1.0, 10.5], b.mat("#908070")));
  b.sign("so-s", ["夜間廊下", "ナースコールは　必ず　一人で　行かないこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#403828", fg: "#f8ecd0" });
  b.lamp("so", [0, 2.5999999999999996, 3.9], "#fff0d0", 0.09, 6, true);
  b.lamp("so", [0, 2.5999999999999996, 9.1], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("so-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("so-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
