import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社裏の神輿蔵（x=-3〜3, z=0〜11）。神輿 mikoshi, 担ぎ棒 katsugi, 名札 nafuda, 提灯 chouchin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a3030");
  const wall = b.mat("#7a3c3c");
  const ceil = b.mat("#2a1010");
  b.room("mg", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080404"), { locked: true, interactive: false });
  b.register("mikoshi", b.box("mikoshi", [1.6, 1.6, 1.4], [-1.6, 0.8, 3.5], b.mat("#c0a040")));
  b.register("katsugi", b.box("katsugi", [0.15, 0.15, 2.4], [2.5, 0.5, 5.5], b.mat("#907040")));
  b.register("nafuda", b.box("nafuda", [0.6, 0.4, 0.05], [-2.9, 1.5, 7.5], b.mat("#d8c8a0")));
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [2.5, 1.6, 9.2], b.mat("#d04040")));
  b.sign("mg-s", ["神輿蔵", "担ぎ手　三十六名"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#401818", fg: "#ffe8c8" });
  b.lamp("mg", [0, 3.0, 3.3], "#ffc080", 0.09, 6, true);
  b.lamp("mg", [0, 3.0, 7.699999999999999], "#ffc080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mikoshi-hito", [-1.8, 0, 9], { ...fig, cloth: "#1c0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mikoshi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
