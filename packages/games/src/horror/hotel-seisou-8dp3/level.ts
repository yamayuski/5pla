import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * ビジネスホテルの客室（x=-3〜3, z=0〜10）。ベッド bed（register）、浴室ドア bath（register）、
 * カートの備品 cart（register）、テレビ tv（register）、出口 exit-door。人影 guest は浴室の曇りガラス、
 * maid は廊下側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a58");
  const wall = b.mat("#d8d0c0");
  const ceil = b.mat("#e8e0d4");
  b.room("kyaku", [0, 0, 5.0], 6, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#4a3a3a"), { locked: true, interactive: false });
  b.register("bed", b.box("bed", [1.6, 0.5, 2.0], [1.4, 0.25, 6.5], b.mat("#f4f0f0")));
  b.register("bath", b.box("bath", [1.2, 2.0, 0.1], [-1.8, 1.0, 9.9], b.mat("#aac0c8")));
  b.register("cart", b.box("cart", [0.7, 1.0, 0.5], [-2.5, 0.5, 2.5], b.mat("#6a6a72")));
  b.register("tv", b.box("tv", [1.0, 0.6, 0.1], [2.9, 1.2, 4], b.mat("#101010")));
  b.sign("room-no", ["404"], [0.4, 0.25], [0, 1.9, 0.12], 0, { bg: "#b8a060", fg: "#222" });
  b.sign("check", ["退室確認済み", "清掃のみ"], [0.9, 0.5], [-2.95, 1.6, 6], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("kyaku", [0, 2.4, 3], "#ffe0b0", 0.25, 7, true);
  b.lamp("kyaku", [0, 2.4, 7], "#ffd8a0", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest", [-1.8, 0, 9.3], { ...fig, cloth: "#e0e0e8", height: 1.0 }, false).rotation.y = Math.PI;
  b.figure("maid", [-1.5, 0, 1.8], { ...fig, cloth: "#202020", height: 1.0 }, false);
  return {};
};
