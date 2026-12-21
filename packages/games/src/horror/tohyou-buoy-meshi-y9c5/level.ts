import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 保守船の操舵室（x=-3〜3, z=0〜11）。舵輪 dasa, 海図 kaizu2, 探照灯 tanshoutou, 救命胴衣 doui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304050");
  const wall = b.mat("#485c70");
  const ceil = b.mat("#161e28");
  b.room("tb2", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04080c"), { locked: true, interactive: false });
  b.register("dasa", b.box("dasa", [0.8, 0.8, 0.2], [-2.3, 1.0, 3.5], b.mat("#604830")));
  b.register("kaizu2", b.box("kaizu2", [0.9, 0.7, 0.1], [2.9, 1.5, 4.5], b.mat("#d8d0b0")));
  b.register("tanshoutou", b.box("tanshoutou", [0.5, 0.5, 0.5], [-2.5, 1.5, 8], b.mat("#d0d080")));
  b.register("doui", b.box("doui", [0.5, 0.5, 0.2], [2.6, 0.9, 9], b.mat("#e07020")));
  b.sign("tb2-s", ["操舵室", "夜間点検　灯浮標"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#305880", fg: "#ffffff" });
  b.lamp("tb2", [0, 2.1999999999999997, 3.3], "#a8c8e8", 0.09, 6, true);
  b.lamp("tb2", [0, 2.1999999999999997, 7.699999999999999], "#a8c8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaimen-h", [1.6, 0, 8.8], { ...fig, cloth: "#a0b0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaimen-h2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
