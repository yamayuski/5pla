import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 空き家の和室（x=-3〜3, z=0〜12）。段ボール danbo、仏壇 butsudan、茶箪笥 tansu、柱時計 hashira、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4030");
  const wall = b.mat("#b8a888");
  const ceil = b.mat("#907858");
  b.room("ak", [0, 0, 6.0], 6, 12, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#382818"), { locked: true, interactive: false });
  b.register("danbo", b.box("danbo", [0.8, 0.6, 0.6], [-2.4, 0.3, 3.5], b.mat("#b89060")));
  b.register("butsudan", b.box("butsudan", [1.0, 1.6, 0.6], [2.5, 0.8, 6], b.mat("#201008")));
  b.register("tansu", b.box("tansu", [1.4, 1.4, 0.5], [-2.6, 0.7, 8], b.mat("#503820")));
  b.register("hashira", b.box("hashira", [0.4, 1.0, 0.2], [0, 1.6, 11.8], b.mat("#6a4828")));
  b.sign("ak-s", ["売家", "内覧可"], [0.8, 0.4], [0, 2.0, 11.7], Math.PI, { bg: "#d8d0b8", fg: "#301808" });
  b.lamp("ak", [0, 2.3, 4], "#ffd8a0", 0.14, 6, true);
  b.lamp("ak", [0, 2.3, 9], "#ffc890", 0.12, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaa", [-1.8, 0, 9], { ...fig, cloth: "#605848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo", [0, 0, 11.0], { ...fig, cloth: "#6a6050", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
