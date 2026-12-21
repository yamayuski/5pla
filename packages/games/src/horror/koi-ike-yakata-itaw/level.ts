import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧家の庭の離れ（x=-3〜3, z=0〜12）。池 ike、餌箱 esa、石灯籠 toro、縁側の障子 engawa、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3428");
  const wall = b.mat("#887858");
  const ceil = b.mat("#6a5838");
  b.room("ki", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#30241a"), { locked: true, interactive: false });
  b.register("ike", b.box("ike", [2.0, 0.05, 3.0], [-1.5, 0.03, 6], b.mat("#182830")));
  b.register("esa", b.box("esa", [0.5, 0.4, 0.4], [2.4, 0.2, 3.5], b.mat("#a07840")));
  b.register("toro", b.cylinder("toro", 0.3, 1.4, [2.4, 0.7, 8], b.mat("#787870")));
  b.register("engawa", b.box("engawa", [1.6, 1.8, 0.06], [0, 0.9, 11.9], b.mat("#e8e0c8")));
  b.sign("ki-s", ["離れ", "池に近寄るべからず"], [0.8, 0.4], [-2.95, 2.0, 9], Math.PI / 2, { bg: "#201408", fg: "#f0d890" });
  b.lamp("ki", [0, 2.4, 4], "#ffd8a0", 0.13, 6, true);
  b.lamp("ki", [0, 2.4, 9], "#ffc890", 0.12, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("onna", [2.0, 0, 6.5], { ...fig, cloth: "#d0c8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koi", [0, 0, 10.8], { ...fig, cloth: "#303840", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
