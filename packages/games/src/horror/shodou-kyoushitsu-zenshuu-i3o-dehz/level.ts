import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の書道教室（x=-3〜3, z=0〜11）。半紙 hanshi, 墨汁 bokuju, 文鎮 bunchin, 掛け軸 kakejiku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6a50");
  const wall = b.mat("#8a7a5a");
  const ceil = b.mat("#403420");
  b.room("sh", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("hanshi", b.box("hanshi", [0.6, 0.02, 0.9], [0, 0.76, 3], b.mat("#f8f8f0")));
  b.register("bokuju", b.box("bokuju", [0.2, 0.2, 0.2], [0.9, 0.8, 3], b.mat("#101010")));
  b.register("bunchin", b.box("bunchin", [0.3, 0.05, 0.05], [-0.6, 0.78, 3], b.mat("#606068")));
  b.register("kakejiku", b.box("kakejiku", [0.6, 1.6, 0.05], [2.9, 1.6, 6], b.mat("#e8d8b0")));
  b.sign("sh-s", ["教室", "書き初め　仕上げ　稽古"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#504028", fg: "#fff0c0" });
  b.lamp("sh", [0, 2.5999999999999996, 3.3], "#ffe8b0", 0.09, 6, true);
  b.lamp("sh", [0, 2.5999999999999996, 7.699999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sh-hito", [-1.5, 0, 8.0], { ...fig, cloth: "#100c06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
