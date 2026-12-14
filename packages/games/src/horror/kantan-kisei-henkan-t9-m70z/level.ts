import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の仕分け室（x=-3.5〜3.5, z=0〜12）。仕分け棚 shiwake, 年賀状の山 nenga, スタンプ台 stamp, ゆうパックの箱 box, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a898");
  const wall = b.mat("#c0b8a8");
  const ceil = b.mat("#605848");
  b.room("kk", [0, 0, 6.0], 7, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("shiwake", b.box("shiwake", [2.0, 1.6, 0.5], [-2.5, 0.8, 3], b.mat("#a89870")));
  b.register("nenga", b.box("nenga", [0.5, 0.4, 0.4], [1.5, 0.8, 5], b.mat("#f0e0d0")));
  b.register("stamp", b.box("stamp", [0.3, 0.1, 0.2], [2.8, 0.9, 7.5], b.mat("#802020")));
  b.register("box", b.box("box", [1.0, 0.8, 0.8], [-2.8, 0.4, 9.5], b.mat("#c0a070")));
  b.sign("kk-s", ["仕分け室", "年賀状　配達日　一月一日　（宛名不明は　別途保管）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#504838", fg: "#fff0d8" });
  b.lamp("kk", [0, 2.5999999999999996, 3.5999999999999996], "#f8f0d8", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 8.399999999999999], "#f8f0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 10.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
