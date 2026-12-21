import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 活版工房（x=-5〜5, z=0〜13）。活字ケース case-a/b（register）、組版台 stone（register）、印刷機 press（register）、
 * 見本刷りの掲示 proof（sign）、出口 exit-door。人影 printer は印刷機の陰、reader は窓際。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3a");
  const wall = b.mat("#8a8470");
  const ceil = b.mat("#4a4034");
  b.room("kobo", [0, 0, 6.5], 10, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3a3a"), { locked: true, interactive: false });
  b.register("case-a", b.box("case-a", [1.6, 1.2, 0.8], [-4.0, 0.6, 4], b.mat("#6a4a2a")));
  b.register("case-b", b.box("case-b", [1.6, 1.2, 0.8], [-4.0, 0.6, 7], b.mat("#6a4a2a")));
  b.register("stone", b.box("stone", [1.8, 0.9, 1.0], [0, 0.45, 6], b.mat("#8a8a90")));
  b.register("press", b.box("press", [1.6, 1.6, 1.0], [3.4, 0.8, 10.5], b.mat("#2a2a30")));
  b.sign("proof", ["見本刷り", "本日の文面"], [1.2, 0.8], [0, 1.8, 12.94], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["火気厳禁"], [0.8, 0.3], [4.95, 1.8, 4], -Math.PI / 2, { bg: "#e8c020", fg: "#111" });
  b.lamp("kobo", [-2, 2.9, 4], "#ffd890", 0.4, 9, true);
  b.lamp("kobo", [2, 2.9, 10], "#ffd890", 0.35, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("printer", [3.4, 0, 11.4], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("reader", [4.4, 0, 6], { ...fig, cloth: "#c8c0b0" }, false).rotation.y = -Math.PI / 2;
  return {};
};
