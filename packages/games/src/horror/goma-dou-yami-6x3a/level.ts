import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の護摩堂（x=-3〜3, z=0〜13）。護摩壇 gomadan, 不動明王像 fudou, 護摩木 gomagi, 鈴 rin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2c20");
  const wall = b.mat("#683c2c");
  const ceil = b.mat("#200e08");
  b.room("gm", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080402"), { locked: true, interactive: false });
  b.register("gomadan", b.box("gomadan", [1.4, 0.6, 1.4], [-0.8, 0.3, 5], b.mat("#483020")));
  b.register("fudou", b.box("fudou", [0.8, 1.8, 0.5], [0, 0.9, 12], b.mat("#383028")));
  b.register("gomagi", b.box("gomagi", [0.6, 0.5, 0.4], [2.5, 0.25, 4], b.mat("#a07848")));
  b.register("rin", b.box("rin", [0.4, 0.4, 0.4], [-2.5, 0.9, 8], b.mat("#c8a040")));
  b.sign("gm-s", ["護摩堂", "夜護摩　加持中"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#a03020", fg: "#fff0d8" });
  b.lamp("gm", [0, 3.4, 3.9], "#ff8840", 0.09, 6, true);
  b.lamp("gm", [0, 3.4, 9.1], "#ff8840", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("honoo-h", [1.6, 0, 9.6], { ...fig, cloth: "#a02808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("honoo-h2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
