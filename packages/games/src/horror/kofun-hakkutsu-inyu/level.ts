import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 発掘テント（x=-3〜3, z=0〜12）。出土品の箱 hako、計測台 sokutei、石室の入口 ishi、日誌 nisshi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585038");
  const wall = b.mat("#a09878");
  const ceil = b.mat("#c8c0a0");
  b.room("kf", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#383020"), { locked: true, interactive: false });
  b.register("hako", b.box("hako", [1.0, 0.5, 0.7], [-2.4, 0.25, 3.5], b.mat("#8a7858")));
  b.register("sokutei", b.box("sokutei", [1.2, 0.9, 0.8], [2.2, 0.45, 6], b.mat("#6a6858")));
  b.register("ishi", b.box("ishi", [1.6, 1.8, 0.4], [0, 0.9, 11.6], b.mat("#383830")));
  b.register("nisshi", b.box("nisshi", [0.5, 0.06, 0.4], [-2.5, 1.0, 8], b.mat("#e0d8b8")));
  b.sign("kf-s", ["調査区", "立入禁止"], [0.8, 0.4], [0, 2.5, 11.3], Math.PI, { bg: "#c8a020", fg: "#101010" });
  b.lamp("kf", [0, 2.6, 4], "#f0e8c8", 0.2, 7, true);
  b.lamp("kf", [0, 2.6, 9], "#e8e0c0", 0.18, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chosa", [2.0, 0, 9], { ...fig, cloth: "#505040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haniwa", [0, 0, 10.8], { ...fig, cloth: "#907050", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
