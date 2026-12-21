import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の階段室（x=-3〜3, z=0〜12）。踊り場の窓 mado2, 郵便受け yubin2, 消火器 shouka, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a80");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#5a5a50");
  b.room("kd", [0, 0, 6.0], 5, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06060a"), { locked: true, interactive: false });
  b.register("mado2", b.box("mado2", [1.0, 1.2, 0.1], [-1.8, 1.6, 3.5], b.mat("#304050")));
  b.register("yubin2", b.box("yubin2", [0.8, 0.6, 0.3], [2.2, 1.2, 5.5], b.mat("#6a7a7a")));
  b.register("shouka", b.box("shouka", [0.3, 0.7, 0.3], [-2.0, 0.35, 8], b.mat("#c02020")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.1, 3.0], [2.3, 1.0, 8.5], b.mat("#4a3a30")));
  b.sign("kd-s", ["階段室", "四〜五階　踊り場"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a7a7a", fg: "#ffffff" });
  b.lamp("kd", [0, 3.0, 3.5999999999999996], "#d0e0d0", 0.09, 6, true);
  b.lamp("kd", [0, 3.0, 8.399999999999999], "#d0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hito", [1.4, 0, 9.6], { ...fig, cloth: "#3a3a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
