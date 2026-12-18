import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い塔の階段室（x=-3〜3, z=0〜12）。手すり tesuri, 踊り場の窓 mado, 古い燭台 shokudai, 荷箱 nibako, 下り口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a645a");
  const wall = b.mat("#504a40");
  const ceil = b.mat("#2a2620");
  b.room("rs", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("tesuri", b.box("tesuri", [0.15, 1.0, 4.0], [-2.7, 0.5, 4], b.mat("#4a3a28")));
  b.register("mado", b.box("mado", [1.0, 1.2, 0.1], [0, 1.8, 11.9], b.mat("#202838")));
  b.register("shokudai", b.box("shokudai", [0.3, 1.4, 0.3], [2.4, 0.7, 6], b.mat("#806030")));
  b.register("nibako", b.box("nibako", [1.0, 0.8, 0.8], [-2.0, 0.4, 8.5], b.mat("#6a5438")));
  b.sign("rs-s", ["塔", "百三段　上るな　数えるな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2620", fg: "#d8c8a0" });
  b.lamp("rs", [0, 3.4, 3.5999999999999996], "#d8c8a0", 0.09, 6, true);
  b.lamp("rs", [0, 3.4, 8.399999999999999], "#d8c8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rs-hito", [0.0, 0, 10.8], { ...fig, cloth: "#060606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
