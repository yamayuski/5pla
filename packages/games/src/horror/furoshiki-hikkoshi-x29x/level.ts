import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き家の座敷（x=-3〜3, z=0〜11）。押入れ oshiire, 風呂敷包み tsutsumi, 段ボール danbo, 柱時計 tokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5040");
  const wall = b.mat("#6e6250");
  const ceil = b.mat("#2c241a");
  b.room("fh", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("oshiire", b.box("oshiire", [1.2, 1.8, 0.6], [-2.2, 0.9, 3], b.mat("#7a6a50")));
  b.register("tsutsumi", b.box("tsutsumi", [0.6, 0.5, 0.6], [2.2, 0.25, 4.5], b.mat("#406040")));
  b.register("danbo", b.box("danbo", [0.7, 0.5, 0.7], [-2.2, 0.25, 7.5], b.mat("#a08860")));
  b.register("tokei", b.box("tokei", [0.3, 1.0, 0.2], [2.7, 1.0, 9], b.mat("#4a3020")));
  b.sign("fh-s", ["空き家", "引き渡し　明朝九時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#4a3c2c", fg: "#fff4dc" });
  b.lamp("fh", [0, 2.5, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("fh", [0, 2.5, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kekkai-hito", [1.6, 0, 8.6], { ...fig, cloth: "#201a14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kekkai-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
