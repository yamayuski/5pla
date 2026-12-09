import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * オフィスビルの夜間エントランス（x=-4〜4, z=0〜12）。検温ゲート gate-unit（register）、
 * 表示 temp、受付 desk、エレベーター lift、出口 exit-door。人影 guard は受付、late はゲートの向こう。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#c8ccd0");
  const ceil = b.mat("#e0e4e8");
  b.room("lobby", [0, 0, 6], 8, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a5a6a"), { locked: true, interactive: false });
  b.register("gate-unit", b.box("gate-unit", [0.5, 1.2, 0.5], [-0.6, 0.6, 4], b.mat("#e8e8ec")));
  b.box("gate-unit2", [0.5, 1.2, 0.5], [0.6, 0.6, 4], b.mat("#e8e8ec"));
  b.sign("temp", ["体温　36.5", "入館どうぞ"], [0.5, 0.3], [0, 1.2, 3.8], Math.PI, { bg: "#103010", fg: "#4aff4a", glow: 0.9 });
  b.register("desk", b.box("desk", [3.0, 1.0, 0.8], [-2.2, 0.5, 9], b.mat("#8a8a90")));
  b.sign("lift-sign", ["エレベーター", "最上階　十三階"], [0.8, 0.4], [3.9, 1.8, 8], -Math.PI / 2, { bg: "#e8e8e0", fg: "#222" });
  b.sign("notice", ["夜間入館　要検温", "異常のある方は入館できません"], [1.4, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("lobby", [0, 2.8, 3], "#f0f4ff", 0.5, 9, true);
  b.lamp("lobby", [0, 2.8, 8], "#f0f4ff", 0.5, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guard", [-2.2, 0, 9.8], { ...fig, cloth: "#1a2a4a" }, false).rotation.y = Math.PI;
  b.figure("late", [0, 0, 10.6], { ...fig, cloth: "#202228", longHair: true }, false).rotation.y = Math.PI;
  return {};
};
