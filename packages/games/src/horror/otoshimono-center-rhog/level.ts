import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 遺失物取扱所（x=-4〜4, z=0〜12）。受付台 counter（register）、傘立て umbrellas（register）、預かり票箱 slips（register）、
 * 棚 shelf（register）、出口 exit-door。人影 owner は受付の窓口の外、passenger は棚の奥。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a8a");
  const wall = b.mat("#d0d4d8");
  const ceil = b.mat("#e4e8ec");
  b.room("lost", [0, 0, 6.0], 8, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a6a7a"), { locked: true, interactive: false });
  b.register("counter", b.box("counter", [3.0, 1.0, 0.8], [0, 0.5, 4], b.mat("#6a7280")));
  b.register("umbrellas", b.box("umbrellas", [0.8, 1.0, 0.8], [-3.4, 0.5, 3], b.mat("#2a2a4a")));
  b.register("slips", b.box("slips", [0.4, 0.3, 0.3], [0.8, 1.15, 4], b.mat("#e0d8b0")));
  b.register("shelf", b.box("shelf", [5.5, 2.0, 0.6], [0, 1.0, 11.5], b.mat("#8a7a5a")));
  b.sign("notice", ["お預かり期間", "三ヶ月"], [0.9, 0.5], [-3.95, 1.7, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("clock", ["0:47"], [0.5, 0.3], [3.95, 2.0, 6], -Math.PI / 2, { bg: "#101010", fg: "#e84040", glow: 0.6 });
  b.lamp("lost", [0, 2.6, 4], "#f0f4ff", 0.3, 8, true);
  b.lamp("lost", [0, 2.6, 9], "#e8ecf8", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("owner", [0, 0, 2.4], { ...fig, cloth: "#404858", height: 1.0 }, false);
  b.figure("passenger", [-1.5, 0, 10.6], { ...fig, cloth: "#1a1a22", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
