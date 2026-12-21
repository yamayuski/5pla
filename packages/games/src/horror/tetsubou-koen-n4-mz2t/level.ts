import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の児童公園（x=-5〜5, z=0〜14）。鉄棒 tetsubou, ベンチ bench, 砂場 sunaba, 街灯 gaitou, 公園の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a30");
  const wall = b.mat("#4a5a40");
  const ceil = b.mat("#1a2a10");
  b.room("tb", [0, 0, 7.0], 10, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("tetsubou", b.box("tetsubou", [3.0, 1.2, 0.1], [0, 0.7, 6], b.mat("#808890")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [-3.5, 0.25, 3], b.mat("#6a4a28")));
  b.register("sunaba", b.box("sunaba", [2.0, 0.2, 2.0], [3.5, 0.1, 9], b.mat("#c0a070")));
  b.register("gaitou", b.box("gaitou", [0.2, 3.0, 0.2], [-3, 1.5, 10], b.mat("#505050")));
  b.sign("tb-s", ["公園", "夜間の利用は　ご遠慮ください　（逆上がり　練習中）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#206040", fg: "#f0fff0" });
  b.lamp("tb", [0, 5.8, 4.2], "#a0b0d0", 0.09, 6, true);
  b.lamp("tb", [0, 5.8, 9.799999999999999], "#a0b0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 7.4], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
