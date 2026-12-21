import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の駐輪場（x=-3〜3, z=0〜12）。自転車ラック rack, 整理札 satsu, 精算機 seisan, 管理小屋 koya, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#70747a");
  const wall = b.mat("#585c62");
  const ceil = b.mat("#22262a");
  b.room("cr", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("rack", b.box("rack", [2.4, 0.9, 0.5], [-1.5, 0.45, 3], b.mat("#6a6a70")));
  b.register("satsu", b.box("satsu", [0.3, 0.2, 0.05], [1.5, 1.3, 5], b.mat("#e0d060")));
  b.register("seisan", b.box("seisan", [0.7, 1.2, 0.5], [2.6, 0.6, 7], b.mat("#406080")));
  b.register("koya", b.box("koya", [1.4, 2.0, 0.1], [-1.8, 1.0, 9.8], b.mat("#5a6a5a")));
  b.sign("cr-s", ["駐輪場", "撤去予定　整理番号　ご確認ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#22262a", fg: "#d8e0f0" });
  b.lamp("cr", [0, 2.8, 3.5999999999999996], "#d8e0f0", 0.09, 6, true);
  b.lamp("cr", [0, 2.8, 8.399999999999999], "#d8e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050506", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
