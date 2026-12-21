import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 実家の玄関と庭先（x=-3〜3, z=0〜11）。焙烙 houroku, 玄関の靴 kutsu, 盆提灯 bon, 仏間の遺影 iei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706050");
  const wall = b.mat("#847060");
  const ceil = b.mat("#302418");
  b.room("mb", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("houroku", b.box("houroku", [0.5, 0.2, 0.5], [-1.6, 0.1, 2.8], b.mat("#8a4a30")));
  b.register("kutsu", b.box("kutsu", [1.4, 0.12, 0.5], [2.3, 0.06, 4.8], b.mat("#403028")));
  b.register("bon", b.box("bon", [0.4, 0.6, 0.4], [-2.5, 1.4, 7.5], b.mat("#f0e0c0")));
  b.register("iei", b.box("iei", [0.4, 0.5, 0.05], [2.6, 1.6, 9.5], b.mat("#c8c0b0")));
  b.sign("mb-s", ["玄関", "お盆　迎え火　十三日"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#503820", fg: "#ffe8c8" });
  b.lamp("mb", [0, 2.4, 3.3], "#ffb860", 0.09, 6, true);
  b.lamp("mb", [0, 2.4, 7.699999999999999], "#ffb860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mukae-ojii", [-1.6, 0, 8.6], { ...fig, cloth: "#e0d8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mukae-ojii2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
