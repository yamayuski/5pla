import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 排水機場の運転室とポンプ室（x=-3〜3, z=0〜12）。水位計 suii, ポンプ盤 pump, 操作盤 sousa, 長靴棚 nagagutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506058");
  const wall = b.mat("#607068");
  const ceil = b.mat("#202a28");
  b.room("hs", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010302"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.4, 1.6, 0.3], [-2.7, 1.2, 2.5], b.mat("#a0b0a0")));
  b.register("pump", b.box("pump", [1.6, 1.4, 1.2], [2.0, 0.7, 5], b.mat("#406050")));
  b.register("sousa", b.box("sousa", [1.2, 0.9, 0.5], [-1.8, 0.45, 8], b.mat("#707870")));
  b.register("nagagutsu", b.box("nagagutsu", [0.8, 0.7, 0.4], [2.4, 0.35, 10], b.mat("#303030")));
  b.sign("hs-s", ["運転室", "警戒水位　三・五メートル"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304840", fg: "#e0fff0" });
  b.lamp("hs", [0, 3.1999999999999997, 3.5999999999999996], "#c0e8d8", 0.09, 6, true);
  b.lamp("hs", [0, 3.1999999999999997, 8.399999999999999], "#c0e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs-hito", [0.0, 0, 10.6], { ...fig, cloth: "#040a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
