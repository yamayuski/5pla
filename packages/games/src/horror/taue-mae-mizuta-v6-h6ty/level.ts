import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水田の畦道（x=-3〜3, z=0〜16）。水口 mizu, 案山子 kakashi, 農具小屋 koya, 軽トラ truck, 帰り道の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a30");
  const wall = b.mat("#444a38");
  const ceil = b.mat("#101620");
  b.room("tu", [0, 0, 8.0], 6, 16, 3.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("mizu", b.box("mizu", [0.5, 0.3, 0.5], [2.4, 0.15, 3], b.mat("#3a5a6a")));
  b.register("kakashi", b.box("kakashi", [0.2, 1.6, 0.2], [-2.2, 0.8, 7], b.mat("#7a6a48")));
  b.register("koya", b.box("koya", [1.6, 1.8, 1.4], [2.0, 0.9, 10], b.mat("#6a5a40")));
  b.register("truck", b.box("truck", [1.4, 1.0, 2.4], [-2.0, 0.5, 13], b.mat("#6a7a5a")));
  b.sign("tu-s", ["畦道", "田植え前　水入れ中　（足元注意）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#303828", fg: "#e0f0c0" });
  b.lamp("tu", [0, 3.5999999999999996, 4.8], "#d0e0f8", 0.09, 6, true);
  b.lamp("tu", [0, 3.5999999999999996, 11.2], "#d0e0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tu-hito", [0.0, 0, 14.5], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tu-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
