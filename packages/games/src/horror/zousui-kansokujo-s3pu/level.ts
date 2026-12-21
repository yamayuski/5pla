import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川の観測所（x=-3〜3, z=0〜12）。水位標 suiihyo, 記録紙 kiroku2, 雨量計 uryou, 非常用無線 radio, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4448");
  const wall = b.mat("#505a60");
  const ceil = b.mat("#1c2224");
  b.room("zk", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("suiihyo", b.box("suiihyo", [0.2, 2.0, 0.2], [-2.6, 1.0, 3], b.mat("#c0c0c0")));
  b.register("kiroku2", b.box("kiroku2", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b0")));
  b.register("uryou", b.box("uryou", [0.3, 0.3, 0.3], [-2.5, 0.95, 7.5], b.mat("#c0c0c0")));
  b.register("radio", b.box("radio", [0.5, 0.3, 0.3], [2.5, 1.0, 9.5], b.mat("#303030")));
  b.sign("zk-s", ["観測所", "水位　警戒　一.八メートル"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283438", fg: "#e0f8ff" });
  b.lamp("zk", [0, 2.5, 3.5999999999999996], "#a0c8d0", 0.09, 6, true);
  b.lamp("zk", [0, 2.5, 8.399999999999999], "#a0c8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("zou-hito", [1.6, 0, 9.8], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("zou-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
