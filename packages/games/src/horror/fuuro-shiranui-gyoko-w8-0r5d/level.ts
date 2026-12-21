import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の小さな渡し船（x=-1.5〜1.5, z=0〜12の細長い船）。船頭の櫂 kai, 提灯 chochin, 乗客の座布団 zabuton, 手すり tesuri, 乗り場の縄 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a4a");
  const wall = b.mat("#585858");
  const ceil = b.mat("#1a1e2a");
  b.room("wt", [0, 0, 6.0], 3, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("kai", b.box("kai", [0.1, 0.1, 1.6], [1.2, 0.5, 1.5], b.mat("#6a5a40")));
  b.register("chochin", b.box("chochin", [0.3, 0.4, 0.3], [0, 1.8, 6], b.mat("#e08030")));
  b.register("zabuton", b.box("zabuton", [0.5, 0.05, 0.5], [-0.8, 0.2, 5], b.mat("#803030")));
  b.register("tesuri", b.box("tesuri", [0.05, 0.5, 2.0], [1.4, 0.7, 8], b.mat("#5a4a38")));
  b.sign("wt-s", ["渡し船", "対岸まで　あと　五分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a2a30", fg: "#ffe8b0" });
  b.lamp("wt", [0, 2.1999999999999997, 3.5999999999999996], "#ffd890", 0.09, 6, true);
  b.lamp("wt", [0, 2.1999999999999997, 8.399999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("wt-hito", [0.0, 0, 1.8], { ...fig, cloth: "#0a0c12", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("wt-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
