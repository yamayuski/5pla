import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 保健室（x=-4〜4, z=0〜10）。身長計 meter（register）、記録簿 ledger（register）、ベッド bed（register）、
 * 薬品棚 shelf（register）、出口 exit-door。人影 pupil はカーテンの内側、nurse は薬品棚の前。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a8");
  const wall = b.mat("#e8e8e0");
  const ceil = b.mat("#f0f0e8");
  b.room("hoken", [0, 0, 5.0], 8, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#5a7a8a"), { locked: true, interactive: false });
  b.register("meter", b.box("meter", [0.5, 2.0, 0.4], [-3.3, 1.0, 3], b.mat("#c8c8c8")));
  b.register("ledger", b.box("ledger", [0.5, 0.05, 0.4], [-2.0, 0.8, 8.5], b.mat("#e0d8b8")));
  b.box("ledger-desk", [1.4, 0.8, 0.7], [-2.0, 0.4, 8.5], b.mat("#8a7a5a"));
  b.register("bed", b.box("bed", [1.8, 0.5, 0.9], [2.8, 0.45, 8.3], b.mat("#e8e8f0")));
  b.box("curtain", [2.0, 1.9, 0.05], [2.8, 1.0, 7.6], b.mat("#a8d0b8"));
  b.register("shelf", b.box("shelf", [1.6, 1.8, 0.4], [3.7, 0.9, 3], b.mat("#d8dcdc")));
  b.sign("poster", ["早寝", "早起き"], [0.7, 0.9], [-3.95, 1.6, 6], Math.PI / 2, { bg: "#f8f0d0", fg: "#2060a0" });
  b.lamp("hoken", [0, 2.7, 4], "#fff4e0", 0.3, 8, true);
  b.lamp("hoken", [2, 2.7, 8], "#fff0d8", 0.2, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pupil", [2.8, 0, 8.0], { ...fig, cloth: "#2a3a6a", height: 0.7 }, false).rotation.y = Math.PI;
  b.figure("nurse", [3.7, 0, 4.0], { ...fig, cloth: "#f0f0f0", height: 1.1 }, false).rotation.y = Math.PI;
  return {};
};
