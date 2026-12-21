import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 疏水の水門トンネル（x=-3〜3, z=0〜14）。水門 suimon, 水路柵 saku, 水位表 hyouji, 手漕ぎ舟 fune, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506058");
  const wall = b.mat("#6a7a70");
  const ceil = b.mat("#243028");
  b.room("sj", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a08"), { locked: true, interactive: false });
  b.register("suimon", b.box("suimon", [1.4, 1.6, 0.3], [-2.0, 0.8, 3], b.mat("#404c48")));
  b.register("saku", b.box("saku", [1.6, 1.0, 0.1], [2.2, 0.5, 5], b.mat("#605850")));
  b.register("hyouji", b.box("hyouji", [0.4, 1.2, 0.1], [-2.8, 1.3, 8], b.mat("#d8d0b0")));
  b.register("fune", b.box("fune", [1.0, 0.4, 2.4], [2.0, 0.2, 10], b.mat("#503828")));
  b.sign("sj-s", ["疏水", "水量　平常"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2a4038", fg: "#d8f8e8" });
  b.lamp("sj", [0, 2.8, 4.2], "#b0e0d0", 0.09, 6, true);
  b.lamp("sj", [0, 2.8, 9.799999999999999], "#b0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sosui-sendou", [1.8, 0, 11.5], { ...fig, cloth: "#202820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sosui-sendou2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
