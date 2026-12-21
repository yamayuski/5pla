import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 動物園の夜間飼育舎（x=-3〜3, z=0〜12）。飼育日誌 shiiku、餌皿 esazara、檻の扉 ori2、ペンライト用の電源盤 dengen、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506048");
  const wall = b.mat("#6a7a60");
  const ceil = b.mat("#404c38");
  b.room("dh", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1a2018"), { locked: true, interactive: false });
  b.register("shiiku", b.box("shiiku", [0.5, 0.05, 0.4], [0.5, 0.9, 3], b.mat("#e0d8b8")));
  b.register("esazara", b.cylinder("esazara", 0.3, 0.1, [-2.2, 0.05, 6], b.mat("#a0a098")));
  b.register("ori2", b.box("ori2", [2.4, 2.2, 0.1], [1.5, 1.1, 8], b.mat("#383838")));
  b.register("dengen", b.box("dengen", [0.6, 0.9, 0.2], [-2.8, 1.3, 10], b.mat("#606058")));
  b.sign("dh-s", ["夜間飼育舎", "餌やり禁止"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#d8c030", fg: "#101010" });
  b.lamp("dh", [0, 2.8, 4], "#e0e8c8", 0.1, 7, true);
  b.lamp("dh", [0, 2.8, 9], "#d8e0c0", 0.08, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kemono", [2.4, 0, 9.8], { ...fig, cloth: "#181810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kemono2", [0, 0, 11.0], { ...fig, cloth: "#0c0c08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
