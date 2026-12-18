import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 校舎の理科準備室（x=-3〜3, z=0〜12）。人体模型 mokei, 標本棚 hyouhon, 顕微鏡 kenbi, 実験台 jikken, 準備室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a890");
  const wall = b.mat("#b0b8a0");
  const ceil = b.mat("#585c48");
  b.room("rk", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("mokei", b.box("mokei", [0.5, 1.7, 0.4], [-2.2, 0.85, 3], b.mat("#e0c0b0")));
  b.register("hyouhon", b.box("hyouhon", [0.4, 1.8, 1.4], [2.7, 0.9, 5], b.mat("#808870")));
  b.register("kenbi", b.box("kenbi", [0.3, 0.4, 0.3], [-2.0, 1.0, 8], b.mat("#202020")));
  b.register("jikken", b.box("jikken", [2.0, 0.9, 0.8], [1.8, 0.45, 10], b.mat("#605848")));
  b.sign("rk-s", ["理科準備室", "模型の　臓器は　元の位置へ　戻すこと"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303828", fg: "#e8f0d0" });
  b.lamp("rk", [0, 2.8, 3.5999999999999996], "#e8f0d0", 0.09, 6, true);
  b.lamp("rk", [0, 2.8, 8.399999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060706", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
