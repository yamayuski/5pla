import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 雀荘（x=-5〜5, z=0〜12）。卓 table（register）、牌山 wall-tiles（register）、点棒入れ tray、
 * 壁の料金表 price、出口 exit-door。人影 p1/p2/p3 は卓の三方向、boss は帳場。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a3a");
  const wall = b.mat("#8a8470");
  const ceil = b.mat("#5a5448");
  b.room("janso", [0, 0, 6], 10, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a2a"), { locked: true, interactive: false });
  b.register("table", b.box("table", [1.6, 0.74, 1.6], [0, 0.37, 7], b.mat("#1a6a3a")));
  b.register("tiles", b.box("tiles", [0.9, 0.12, 0.9], [0, 0.8, 7], b.mat("#e8e0c8")));
  b.sign("price", ["ご利用料金", "一半荘　　三百円"], [1.4, 0.5], [-4.95, 1.8, 5], Math.PI / 2, { bg: "#f0e8c8", fg: "#222" });
  b.sign("score", ["東 25000", "南 25000", "西 25000", "北 ?????"], [0.8, 0.9], [0, 1.8, 11.94], Math.PI, { bg: "#101010", fg: "#e8d040", glow: 0.6 });
  b.box("counter", [3, 1.0, 0.7], [3.4, 0.5, 11], b.mat("#4a3a2a"));
  b.lamp("janso", [0, 2.7, 7], "#ffd890", 0.5, 8, true);
  b.lamp("janso", [0, 2.7, 3], "#ffd890", 0.25, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("p1", [1.6, 0, 7], { ...fig, cloth: "#3a2a2a" }, false).rotation.y = -Math.PI / 2;
  b.figure("p2", [0, 0, 8.6], { ...fig, cloth: "#2a3a3a" }, false).rotation.y = Math.PI;
  b.figure("p3", [-1.6, 0, 7], { ...fig, cloth: "#3a3a2a" }, false).rotation.y = Math.PI / 2;
  b.figure("boss", [3.4, 0, 11.8], { ...fig, cloth: "#1a1a1a", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
