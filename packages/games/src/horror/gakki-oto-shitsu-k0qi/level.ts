import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の音楽室（x=-3〜3, z=0〜10）。ピアノ piano9、カセットデッキ deck9、指揮台 shikidai、肖像画 shouzou9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6c5c48");
  const wall = b.mat("#907c60");
  const ceil = b.mat("#504030");
  b.room("on", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1408"), { locked: true, interactive: false });
  b.register("piano9", b.box("piano9", [1.6, 1.1, 0.7], [-1.8, 0.55, 8], b.mat("#101010")));
  b.register("deck9", b.box("deck9", [0.5, 0.2, 0.3], [0.8, 0.95, 3.5], b.mat("#404040")));
  b.register("shikidai", b.box("shikidai", [0.8, 0.3, 0.8], [0, 0.15, 6], b.mat("#705030")));
  b.register("shouzou9", b.box("shouzou9", [1.0, 0.8, 0.05], [2.95, 2.0, 6], b.mat("#503828")));
  b.sign("ong-s", ["音楽室", "合唱コンクール　課題曲"], [0.9, 0.45], [0.8, 2.3, 9.9], Math.PI, { bg: "#403020", fg: "#f8e8c8" });
  b.lamp("on", [0, 2.7, 3], "#f0d8a8", 0.1, 6, true);
  b.lamp("on", [0, 2.7, 7], "#e8d0a0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gasshou", [2.0, 0, 8.4], { ...fig, cloth: "#303028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gasshou2", [0, 0, 9.2], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
