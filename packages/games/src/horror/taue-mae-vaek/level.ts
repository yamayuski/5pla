import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田んぼの脇の農機具小屋（x=-3〜3, z=0〜12）。トラクター tractor, 長靴 nagagutsu, 水門 suimon, 農具の棚 noguu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c5844");
  const wall = b.mat("#606c54");
  const ceil = b.mat("#242c1c");
  b.room("tm", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("tractor", b.box("tractor", [1.6, 1.4, 2.4], [-1.8, 0.7, 4], b.mat("#306030")));
  b.register("nagagutsu", b.box("nagagutsu", [0.4, 0.5, 0.3], [2.5, 0.25, 4.5], b.mat("#304040")));
  b.register("suimon", b.box("suimon", [0.8, 0.6, 0.1], [-2.6, 0.9, 8.5], b.mat("#706050")));
  b.register("noguu", b.box("noguu", [0.4, 1.8, 1.2], [2.7, 0.9, 9.5], b.mat("#6a5030")));
  b.sign("tm-s", ["農機具小屋", "水入れ　前夜"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304830", fg: "#e8ffe8" });
  b.lamp("tm", [0, 2.5999999999999996, 3.5999999999999996], "#c0e8c0", 0.09, 6, true);
  b.lamp("tm", [0, 2.5999999999999996, 8.399999999999999], "#c0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taue-hito", [1.5, 0, 9.6], { ...fig, cloth: "#142018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taue-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
