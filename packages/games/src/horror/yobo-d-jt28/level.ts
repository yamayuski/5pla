import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 丘の上の養蜂小屋（x=-2〜2, z=0〜11）。巣箱 subako, 燻煙器 kunen, 防護網の帽子 boshi, 蜜蝋の棚 mitsu, 外への戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7050");
  const wall = b.mat("#5a5238");
  const ceil = b.mat("#26200e");
  b.room("yb", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("subako", b.box("subako", [0.8, 0.8, 0.6], [-1.2, 0.4, 3], b.mat("#c0a050")));
  b.register("kunen", b.box("kunen", [0.3, 0.4, 0.3], [1.5, 0.2, 5], b.mat("#707070")));
  b.register("boshi", b.box("boshi", [0.4, 0.3, 0.4], [-1.4, 1.2, 7.5], b.mat("#d0d0c0")));
  b.register("mitsu", b.box("mitsu", [0.6, 1.6, 1.2], [1.5, 0.8, 9], b.mat("#a08030")));
  b.sign("yb-s", ["養蜂小屋", "巣箱に　耳を　あてるな"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#26200e", fg: "#f0d890" });
  b.lamp("yb", [0, 2.5999999999999996, 3.3], "#f0d890", 0.09, 6, true);
  b.lamp("yb", [0, 2.5999999999999996, 7.699999999999999], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 9.4], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
