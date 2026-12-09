import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ボウリング場（x=-6〜6, z=0〜16）。ピンセッター pins（register）、スコア表示 score（register）、レーン lane、
 * ボール棚 balls（register）、受付 counter（register）、出口 exit-door。人影 bowler はレーン端、clerk は受付。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8a870");
  const wall = b.mat("#2a2a3a");
  const ceil = b.mat("#14141c");
  b.room("alley", [0, 0, 8.0], 12, 16, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3a5a"), { locked: true, interactive: false });
  b.box("lane", [2.0, 0.05, 11], [0, 0.03, 9.5], b.mat("#d8b878"));
  b.register("pins", b.box("pins", [1.4, 0.5, 0.8], [0, 0.4, 14.6], b.mat("#f4f4f0")));
  b.register("score", b.box("score", [2.4, 0.9, 0.1], [0, 2.4, 15.9], b.mat("#101830")));
  b.sign("score-text", ["九番　　　　年齢"], [2.2, 0.7], [0, 2.4, 15.82], Math.PI, { bg: "#08101a", fg: "#58e0ff", glow: 0.7 });
  b.register("balls", b.box("balls", [1.8, 0.9, 0.6], [-4.8, 0.45, 5], b.mat("#6a2a4a")));
  b.register("counter", b.box("counter", [2.2, 1.0, 0.7], [4.5, 0.5, 3], b.mat("#4a4a5a")));
  b.sign("rule", ["最終レーン　消灯", "必ず　三投まで"], [1.4, 0.5], [5.95, 1.8, 7], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("alley", [0, 3.0, 5], "#d0a0ff", 0.3, 10, true);
  b.lamp("alley", [0, 3.0, 12], "#a0d0ff", 0.3, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bowler", [0, 0, 13], { ...fig, cloth: "#3a2a4a", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("clerk", [4.5, 0, 4.2], { ...fig, cloth: "#a02020", height: 0.95 }, false).rotation.y = Math.PI;
  return {};
};
