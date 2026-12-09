import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 合唱練習室（x=-5〜5, z=0〜13）。ピアノ piano（register）、譜面台 stand-0〜3、指揮台 podium（register）、
 * 壁の防音パネル、出口 exit-door。人影 bass は後列、conductor は指揮台。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a4a");
  const wall = b.mat("#b8a890");
  const ceil = b.mat("#d0c4b0");
  b.room("choir", [0, 0, 6.5], 10, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a4a3a"), { locked: true, interactive: false });
  b.register("piano", b.box("piano", [1.6, 1.0, 0.7], [-3.4, 0.5, 4], b.mat("#101014")));
  for (let i = 0; i < 4; i++) {
    b.box("stand-" + i, [0.5, 1.3, 0.3], [-1.8 + i * 1.2, 0.65, 8], b.mat("#2a2a2e"));
  }
  b.register("podium", b.box("podium", [1.0, 0.3, 1.0], [0, 0.15, 5.4], b.mat("#6a4a2a")));
  b.sign("score", ["練習曲　第四節", "パート　S A T B"], [1.4, 0.7], [0, 2.0, 12.94], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["発声練習は 十九時まで"], [1.4, 0.3], [4.95, 1.8, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("choir", [0, 3.1, 4], "#fff0d0", 0.4, 9, true);
  b.lamp("choir", [0, 3.1, 10], "#fff0d0", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bass", [1.8, 0, 11], { ...fig, cloth: "#202028", height: 1.15 }, false).rotation.y = Math.PI;
  b.figure("conductor", [0, 0, 11.9], { ...fig, cloth: "#101010", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
