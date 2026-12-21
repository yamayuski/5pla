import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉園後の盆栽園（x=-3〜3, z=0〜12）。老松の鉢 matsu, 剪定ばさみ hasami, 針金 harigane, 水やり如雨露 joro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7a58");
  const wall = b.mat("#788868");
  const ceil = b.mat("#3a3a2e");
  b.room("bn", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050806"), { locked: true, interactive: false });
  b.register("matsu", b.box("matsu", [0.7, 1.2, 0.7], [0, 0.6, 5], b.mat("#4a5a38")));
  b.register("hasami", b.box("hasami", [0.3, 0.04, 0.1], [2.3, 0.9, 3], b.mat("#909090")));
  b.register("harigane", b.box("harigane", [0.05, 0.5, 0.05], [-2.3, 0.6, 7.5], b.mat("#a08040")));
  b.register("joro", b.box("joro", [0.4, 0.35, 0.2], [2.3, 0.2, 8.5], b.mat("#3a6a8a")));
  b.sign("bn-s", ["盆栽園", "園内　お静かに"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#586848", fg: "#f0ffd8" });
  b.lamp("bn", [0, 3.0, 3.5999999999999996], "#d8f0c0", 0.09, 6, true);
  b.lamp("bn", [0, 3.0, 8.399999999999999], "#d8f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bn-hito", [-1.6, 0, 9.8], { ...fig, cloth: "#101408", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
