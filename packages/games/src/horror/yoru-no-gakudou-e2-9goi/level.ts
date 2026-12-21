import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童保育室（x=-4〜4, z=0〜14）。名札ボード nafuda, ランドセル randoseru, 折り紙 origami, 時計 tokei2, 玄関 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0a870");
  const wall = b.mat("#d0b880");
  const ceil = b.mat("#6a5028");
  b.room("gd", [0, 0, 7.0], 8, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("nafuda", b.box("nafuda", [1.6, 0.8, 0.1], [-3.9, 1.8, 6], b.mat("#d0c090")));
  b.register("randoseru", b.box("randoseru", [0.4, 0.5, 0.3], [2.5, 0.25, 4], b.mat("#a03030")));
  b.register("origami", b.box("origami", [0.6, 0.1, 0.6], [0, 0.7, 8], b.mat("#e060a0")));
  b.register("tokei2", b.box("tokei2", [0.4, 0.4, 0.1], [3.9, 2.4, 10], b.mat("#f0f0e0")));
  b.sign("gd-s", ["学童保育室", "お迎えの方へ　お名前を　お知らせください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e08020", fg: "#fff8f0" });
  b.lamp("gd", [0, 2.8, 4.2], "#ffe8b0", 0.09, 6, true);
  b.lamp("gd", [0, 2.8, 9.799999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gd-hito", [0.0, 0, 12.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gd-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
