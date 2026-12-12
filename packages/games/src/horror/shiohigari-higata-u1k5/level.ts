import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 干潟の管理小屋（x=-3〜3, z=0〜12）。熊手 kumade, バケツ baketsu, 潮見表 shiomi, 浮き桟橋 sanbashi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485860");
  const wall = b.mat("#607078");
  const ceil = b.mat("#202c30");
  b.room("sg", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0c"), { locked: true, interactive: false });
  b.register("kumade", b.box("kumade", [0.1, 1.0, 0.5], [-2.6, 0.5, 3], b.mat("#806040")));
  b.register("baketsu", b.box("baketsu", [0.4, 0.4, 0.4], [2.3, 0.2, 4.5], b.mat("#3060c0")));
  b.register("shiomi", b.box("shiomi", [0.9, 0.7, 0.05], [-2.8, 1.5, 8], b.mat("#e0dcc8")));
  b.register("sanbashi", b.box("sanbashi", [1.2, 0.2, 2.0], [2.0, 0.1, 10], b.mat("#706040")));
  b.sign("sg-s", ["管理小屋", "満潮　二十三時十分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305060", fg: "#e0f4ff" });
  b.lamp("sg", [0, 2.4, 3.5999999999999996], "#b0dce8", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 8.399999999999999], "#b0dce8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("higata-hito", [1.5, 0, 9.0], { ...fig, cloth: "#283438", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("higata-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
