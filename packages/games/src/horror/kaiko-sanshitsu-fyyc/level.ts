import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 蚕室（x=-3〜3, z=0〜12）。蚕棚 kaiko, 桑の籠 kuwa, 温度計 ondo3, 繭の山 mayu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a58");
  const wall = b.mat("#b0a078");
  const ceil = b.mat("#5a4c30");
  b.room("ks", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161208"), { locked: true, interactive: false });
  b.register("kaiko", b.box("kaiko", [0.6, 1.8, 2.4], [-2.6, 0.9, 4], b.mat("#a08a60")));
  b.register("kuwa", b.box("kuwa", [0.8, 0.4, 0.8], [2.2, 0.2, 3.5], b.mat("#487040")));
  b.register("ondo3", b.box("ondo3", [0.2, 0.3, 0.1], [2.8, 1.4, 7], b.mat("#d0d0c0")));
  b.register("mayu", b.box("mayu", [1.0, 0.7, 1.0], [-2.2, 0.35, 8.5], b.mat("#f0ece0")));
  b.sign("ks-s", ["蚕室", "室温　二十五度　保つこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a5a2a", fg: "#fff8d8" });
  b.lamp("ks", [0, 3.0, 3.5999999999999996], "#f0e4b0", 0.09, 6, true);
  b.lamp("ks", [0, 3.0, 8.399999999999999], "#f0e4b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaa", [1.6, 0, 9.4], { ...fig, cloth: "#c8c0b0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("obaa2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
