import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 干潟の観察小屋（x=-3〜3, z=0〜14）。潮見表 shiomi, 杭 kui, 双眼鏡 soukan2, 長靴 nagagutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#8a9098");
  const ceil = b.mat("#303438");
  b.room("hg", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0e10"), { locked: true, interactive: false });
  b.register("shiomi", b.box("shiomi", [0.9, 0.7, 0.1], [-2.9, 1.5, 3], b.mat("#e0d8c0")));
  b.register("kui", b.box("kui", [0.2, 1.8, 0.2], [2.6, 0.9, 5.5], b.mat("#605040")));
  b.register("soukan2", b.box("soukan2", [0.5, 0.3, 0.4], [-2.6, 1.1, 8], b.mat("#303030")));
  b.register("nagagutsu", b.box("nagagutsu", [0.4, 0.4, 0.3], [2.5, 0.2, 10], b.mat("#406040")));
  b.sign("hg-s", ["干潟", "満潮　十八時四十分"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#506878", fg: "#f0f8ff" });
  b.lamp("hg", [0, 2.8, 4.2], "#ffc8a0", 0.09, 6, true);
  b.lamp("hg", [0, 2.8, 9.799999999999999], "#ffc8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sunaji-h", [1.5, 0, 11.2], { ...fig, cloth: "#483c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sunaji-h2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
