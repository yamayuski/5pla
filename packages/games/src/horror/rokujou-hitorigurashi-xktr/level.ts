import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いアパートの六畳間（x=-2.5〜2.5, z=0〜12）。壁 kabe3, 押入れ oshiire, ちゃぶ台 chabudai, 窓 mado3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a888");
  const wall = b.mat("#8a7a60");
  const ceil = b.mat("#a89878");
  b.room("rk", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("kabe3", b.box("kabe3", [0.2, 2.0, 2.0], [-2.4, 1.0, 4], b.mat("#9a8a70")));
  b.register("oshiire", b.box("oshiire", [1.4, 2.0, 0.6], [1.5, 1.0, 6], b.mat("#7a6a50")));
  b.register("chabudai", b.box("chabudai", [1.0, 0.4, 1.0], [-0.5, 0.2, 8], b.mat("#6a4a30")));
  b.register("mado3", b.box("mado3", [1.2, 1.2, 0.1], [1.5, 1.6, 10.5], b.mat("#506070")));
  b.sign("rk-s", ["六畳間", "壁薄　静かに"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a7a58", fg: "#202020" });
  b.lamp("rk", [0, 2.4, 3.5999999999999996], "#e8d8a0", 0.09, 6, true);
  b.lamp("rk", [0, 2.4, 8.399999999999999], "#e8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rinjin", [-1.4, 0, 9.6], { ...fig, cloth: "#2a2a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rinjin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
