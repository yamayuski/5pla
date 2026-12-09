import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 詰所（x=-5〜5, z=0〜14）。ポンプ車 truck（register）、半鐘 bell（register）、ホースの巻き台 hose（register）、
 * 当番表 duty（sign）、出口 exit-door。人影 captain は車の陰、member は出動の列。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a6a");
  const wall = b.mat("#b8b8b0");
  const ceil = b.mat("#8a8a84");
  b.room("tsume", [0, 0, 7], 10, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#8a2a2a"), { locked: true, interactive: false });
  b.register("truck", b.box("truck", [2.4, 2.0, 5.0], [2.2, 1.0, 9], b.mat("#c82020")));
  b.register("bell", b.cylinder("bell", 0.6, 0.4, [-4.3, 2.4, 4], b.mat("#c8a020")));
  b.register("hose", b.cylinder("hose", 0.4, 0.8, [-3.6, 0.2, 10], b.mat("#e8c020")));
  b.sign("duty", ["夜警当番表", "本日　1名"], [1.2, 0.6], [-4.95, 1.8, 7], Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.sign("rule", ["出動は 二十四時間　待機"], [1.4, 0.3], [4.95, 1.9, 3], -Math.PI / 2, { bg: "#c82020", fg: "#fff" });
  b.lamp("tsume", [-2, 3.4, 4], "#fff0c8", 0.4, 10, true);
  b.lamp("tsume", [-2, 3.4, 11], "#fff0c8", 0.35, 10, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("captain", [0, 0, 12.4], { ...fig, cloth: "#1a2a4a", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("member", [-3.2, 0, 8], { ...fig, cloth: "#2a3a5a" }, false).rotation.y = Math.PI / 2;
  return {};
};
