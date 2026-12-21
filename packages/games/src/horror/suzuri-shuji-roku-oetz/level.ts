import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町の書道教室（x=-3〜3, z=0〜11）。硯 suzuri, 半紙 hanshi, 文鎮 bunchin, 掛け軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5648");
  const wall = b.mat("#6a6658");
  const ceil = b.mat("#26241e");
  b.room("sj", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("suzuri", b.box("suzuri", [0.6, 0.15, 0.4], [-1.8, 0.8, 3], b.mat("#202020")));
  b.register("hanshi", b.box("hanshi", [0.9, 0.03, 0.6], [2.2, 0.78, 4.8], b.mat("#f0ece0")));
  b.register("bunchin", b.box("bunchin", [0.5, 0.1, 0.1], [-2.4, 0.8, 7], b.mat("#605850")));
  b.register("kakejiku", b.box("kakejiku", [0.7, 1.4, 0.05], [2.9, 1.6, 9], b.mat("#d8ccb0")));
  b.sign("sj-s", ["書道教室", "今月の課題　「在」"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403c30", fg: "#f4f0e0" });
  b.lamp("sj", [0, 2.4, 3.3], "#e8e0c0", 0.09, 6, true);
  b.lamp("sj", [0, 2.4, 7.699999999999999], "#e8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("suzuri-hito", [1.6, 0, 8.8], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("suzuri-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
