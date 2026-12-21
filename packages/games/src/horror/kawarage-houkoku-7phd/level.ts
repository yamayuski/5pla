import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の観測所（x=-3〜3, z=0〜9）。水位記録計 kiroku、観測窓 mado6、無線 musen11、長靴 nagagutsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586058");
  const wall = b.mat("#788078");
  const ceil = b.mat("#3c443c");
  b.room("kw", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141814"), { locked: true, interactive: false });
  b.register("kiroku", b.box("kiroku", [0.8, 1.0, 0.4], [-2.4, 0.5, 3], b.mat("#c0c0b0")));
  b.register("mado6", b.box("mado6", [1.4, 1.0, 0.1], [0, 1.4, 8.8], b.mat("#304050")));
  b.register("musen11", b.box("musen11", [0.4, 0.3, 0.2], [2.6, 1.2, 4], b.mat("#303030")));
  b.register("nagagutsu", b.box("nagagutsu", [0.5, 0.4, 0.3], [2.3, 0.2, 7], b.mat("#204020")));
  b.sign("kw-s", ["観測所", "警戒水位　超過"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#d03030", fg: "#ffffff" });
  b.lamp("kw", [0, 2.4, 2.6999999999999997], "#c0e0c0", 0.09, 6, true);
  b.lamp("kw", [0, 2.4, 6.3], "#c0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nagareru", [1.4, 0, 7.0], { ...fig, cloth: "#202820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nagareru2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
