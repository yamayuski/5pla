import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 公園の一角（x=-5〜5, z=0〜14）。紙芝居の舞台 stage（register）、ベンチ bench-0〜2、水飴の屋台 stall（register）、
 * 街灯 lamp、出口 exit-door。人影 storyteller は舞台の陰、kid は客席の後ろ。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a4a");
  const wall = b.mat("#2a3228");
  const ceil = b.mat("#06080e");
  b.room("park", [0, 0, 7.0], 10, 14, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a5a5a"), { locked: true, interactive: false });
  b.register("stage", b.box("stage", [1.2, 1.0, 0.5], [0, 1.2, 8], b.mat("#8a4a2a")));
  b.sign("stage-text", ["紙芝居", "第　 十二 話"], [0.9, 0.7], [0, 1.2, 7.72], Math.PI, { bg: "#f0e0b0", fg: "#222" });
  for (let i = 0; i < 3; i++) {
    b.box("bench-" + i, [1.8, 0.45, 0.5], [-2.5 + i * 2.5, 0.23, 4.6], b.mat("#6a5a3a"));
  }
  b.register("stall", b.box("stall", [1.4, 1.2, 0.8], [-4.0, 0.6, 9], b.mat("#c8a050")));
  b.sign("rule", ["公園の使用は 日没まで"], [1.4, 0.3], [4.95, 1.8, 4], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("park", [0, 4.8, 4], "#ffe0a0", 0.4, 10, true);
  b.lamp("park", [0, 4.8, 10], "#ffd890", 0.3, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("storyteller", [0, 0, 9.0], { ...fig, cloth: "#2a2a30", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("kid", [-1.2, 0, 3.4], { ...fig, cloth: "#c88a4a", height: 0.7 }, false).rotation.y = 0;
  return {};
};
