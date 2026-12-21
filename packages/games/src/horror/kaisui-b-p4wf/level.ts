import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 砂浜の監視小屋と波打ち際（x=-3〜3, z=0〜12）。ブイ buoy, 監視台 kanshi, 浮き輪 ukiwa, 注意看板 chui, 浜の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09878");
  const wall = b.mat("#706a50");
  const ceil = b.mat("#04060c");
  b.room("ks", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000208"), { locked: true, interactive: false });
  b.register("buoy", b.box("buoy", [0.6, 0.6, 0.6], [-2.0, 0.3, 3.0], b.mat("#d04020")));
  b.register("kanshi", b.box("kanshi", [1.0, 2.0, 1.0], [2.2, 1.0, 4.6], b.mat("#a0a090")));
  b.register("ukiwa", b.box("ukiwa", [0.8, 0.2, 0.8], [-1.6, 0.1, 7.0], b.mat("#e0a020")));
  b.register("chui", b.box("chui", [1.0, 0.6, 0.1], [2.2, 1.4, 9.0], b.mat("#e0e0d0")));
  b.sign("ks-s", ["浜辺", "遊泳禁止　夜間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#04060c", fg: "#a0c0e0" });
  b.lamp("ks", [0, 2.8, 3.5999999999999996], "#a0c0e0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 8.399999999999999], "#a0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
