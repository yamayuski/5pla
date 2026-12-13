import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 将棋会館の、対局室（x=-3〜3, z=0〜11）。将棋盤 ban, 駒台 komadai, 対局時計 clock, 棋譜 kifu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6850");
  const wall = b.mat("#907c60");
  const ceil = b.mat("#342a1c");
  b.room("st", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("ban", b.box("ban", [1.0, 0.3, 1.0], [0, 0.4, 4], b.mat("#d0a860")));
  b.register("komadai", b.box("komadai", [0.4, 0.15, 0.4], [1.6, 0.4, 4], b.mat("#a08040")));
  b.register("clock", b.box("clock", [0.3, 0.2, 0.2], [-2.5, 0.95, 7.5], b.mat("#303030")));
  b.register("kifu", b.box("kifu", [0.4, 0.05, 0.3], [2.5, 0.95, 9], b.mat("#e8e0d0")));
  b.sign("st-s", ["対局室", "詰将棋　十三手　詰み"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#fff0d0" });
  b.lamp("st", [0, 2.4, 3.3], "#ffe0a0", 0.09, 6, true);
  b.lamp("st", [0, 2.4, 7.699999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shogi-hito", [0, 0, 6.4], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shogi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
