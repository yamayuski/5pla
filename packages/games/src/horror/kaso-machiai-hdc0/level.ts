import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 火葬場の待合室（x=-5〜5, z=0〜12）。呼び出し表示 board（sign）、番号札の机 table（register）、湯呑み tea（register）、
 * 窓の外の庭 garden、出口 exit-door。人影 relative は畳の端、attendant は奥の受付。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a888");
  const wall = b.mat("#e8e4d8");
  const ceil = b.mat("#f0ece0");
  b.room("machiai", [0, 0, 6], 10, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a5a4a"), { locked: true, interactive: false });
  b.register("table", b.box("table", [3.0, 0.4, 1.0], [0, 0.2, 6], b.mat("#7a5a3a")));
  b.register("tea", b.cylinder("tea", 0.1, 0.08, [-0.8, 0.45, 6], b.mat("#e8e0d0")));
  b.sign("board", ["お呼び出し", "待合番号　七番"], [1.6, 0.6], [0, 2.1, 11.94], Math.PI, { bg: "#101010", fg: "#ffb040", glow: 0.7 });
  b.sign("rule", ["お静かに　お待ちください"], [1.4, 0.3], [-4.95, 1.8, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("window", ["（窓の外：庭）"], [1.6, 1.0], [4.95, 1.5, 6], -Math.PI / 2, { bg: "#aab8a0", fg: "#aab8a0" });
  b.lamp("machiai", [0, 2.7, 4], "#fff4e0", 0.35, 9, true);
  b.lamp("machiai", [0, 2.7, 9], "#fff4e0", 0.3, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("relative", [-3.6, 0, 7.5], { ...fig, cloth: "#101010" }, false).rotation.y = Math.PI / 2;
  b.figure("attendant", [0, 0, 11.4], { ...fig, cloth: "#202028", height: 1.05 }, false).rotation.y = Math.PI;
  return {};
};
