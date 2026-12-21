import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 養蚕農家の二階座敷（x=-3.5〜3.5, z=0〜12）。蚕棚 tana, 桑籠 kago, 繭の山 mayu, 梯子穴 hashigo, 階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8a68");
  const wall = b.mat("#aa9a78");
  const ceil = b.mat("#5a4a30");
  b.room("yn", [0, 0, 6.0], 7, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [0.8, 1.8, 2.5], [-2.8, 0.9, 4], b.mat("#7a6a48")));
  b.register("kago", b.box("kago", [0.7, 0.4, 0.7], [1.5, 0.2, 3], b.mat("#8a7a50")));
  b.register("mayu", b.box("mayu", [0.9, 0.5, 0.9], [2.2, 0.25, 7], b.mat("#f0ecd8")));
  b.register("hashigo", b.box("hashigo", [0.8, 0.05, 0.8], [-1.0, 0.03, 9], b.mat("#3a2a18")));
  b.sign("yn-s", ["二階座敷", "蚕室　（暖房中・戸は閉めること）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#605038", fg: "#f8e8c0" });
  b.lamp("yn", [0, 2.4, 3.5999999999999996], "#f0e0a8", 0.09, 6, true);
  b.lamp("yn", [0, 2.4, 8.399999999999999], "#f0e0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yn-hito", [2.5, 0, 10.5], { ...fig, cloth: "#0c0a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
