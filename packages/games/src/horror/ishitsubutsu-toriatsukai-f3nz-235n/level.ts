import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 終着駅の遺失物取扱所の奥（x=-3〜3, z=0〜12）。傘立て kasa, 鞄の棚 kaban, 受取票 uketori, 時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5048");
  const wall = b.mat("#5a6058");
  const ceil = b.mat("#1a1e18");
  b.room("is", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("kasa", b.box("kasa", [0.5, 0.9, 0.5], [-2.3, 0.45, 3], b.mat("#304860")));
  b.register("kaban", b.box("kaban", [1.2, 1.6, 0.5], [2.6, 0.8, 5.5], b.mat("#604838")));
  b.register("uketori", b.box("uketori", [0.45, 0.05, 0.3], [-2.4, 0.9, 8.5], b.mat("#e8e8e0")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.08], [2.9, 2.0, 10], b.mat("#c8c8c0")));
  b.sign("is-s", ["保管室", "保管中　二百三点"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3028", fg: "#e8f8d8" });
  b.lamp("is", [0, 2.5999999999999996, 3.5999999999999996], "#e0f0d0", 0.09, 6, true);
  b.lamp("is", [0, 2.5999999999999996, 8.399999999999999], "#e0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ishitsu-hito", [-1.7, 0, 9.8], { ...fig, cloth: "#0c100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ishitsu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
