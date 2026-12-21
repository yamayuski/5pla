import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃校の図工室（x=-3〜3, z=0〜12）。作業机 tsukue, 彫刻刀 chokoku, 木の版 han, 作品棚 sakuhin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6450");
  const wall = b.mat("#7a7460");
  const ceil = b.mat("#2a261c");
  b.room("bk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080804"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.4, 0.8, 0.7], [-1.8, 0.4, 3], b.mat("#907850")));
  b.register("chokoku", b.box("chokoku", [0.3, 0.04, 0.2], [2.5, 0.9, 5], b.mat("#a0a0a0")));
  b.register("han", b.box("han", [0.5, 0.05, 0.4], [-2.5, 0.9, 8], b.mat("#a08048")));
  b.register("sakuhin", b.box("sakuhin", [0.5, 1.6, 1.4], [2.8, 0.8, 9.5], b.mat("#806848")));
  b.sign("bk-s", ["図工室", "搬出　机　三十脚"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#483c28", fg: "#fff4d0" });
  b.lamp("bk", [0, 2.5999999999999996, 3.5999999999999996], "#f0e8c0", 0.09, 6, true);
  b.lamp("bk", [0, 2.5999999999999996, 8.399999999999999], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bunbou-ko", [1.6, 0, 9.6], { ...fig, cloth: "#181408", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bunbou-ko2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
