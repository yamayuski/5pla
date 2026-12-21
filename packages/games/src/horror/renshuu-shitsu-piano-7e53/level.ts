import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の音楽室（x=-3〜3, z=0〜12）。ピアノ piano, 作曲家の肖像 sakkyoku, 譜面台 fumen, 準備室の戸 junbi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#4a3a28");
  const ceil = b.mat("#5a4a38");
  b.room("on", [0, 0, 6.0], 7, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("piano", b.box("piano", [1.6, 1.2, 0.8], [-1.5, 0.6, 4.5], b.mat("#101010")));
  b.register("sakkyoku", b.box("sakkyoku", [2.4, 0.8, 0.1], [2.2, 2.6, 2.0], b.mat("#7a6a4a")));
  b.register("fumen", b.box("fumen", [0.5, 0.1, 0.3], [-1.5, 1.2, 4], b.mat("#e0d8c0")));
  b.register("junbi", b.box("junbi", [0.9, 2.0, 0.1], [2.0, 1.0, 11.8], b.mat("#5a4a38")));
  b.sign("on-s", ["音楽室", "合唱コンクール　前日"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a4a2a", fg: "#f0e0b0" });
  b.lamp("on", [0, 3.4, 3.5999999999999996], "#e8d090", 0.09, 6, true);
  b.lamp("on", [0, 3.4, 8.399999999999999], "#e8d090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ongaku", [1.6, 0, 9.8], { ...fig, cloth: "#2a2a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ongaku2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
