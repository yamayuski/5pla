import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 月極兼用のコインパーキング（x=-5〜5, z=0〜16）。精算機 seisan, ロック板 rokku, 車止め kuruma, 看板 kanban, 出口ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#2a2a28");
  b.room("cp", [0, 0, 8.0], 10, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 10, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010101"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.6, 1.4, 0.5], [-3, 0.7, 5], b.mat("#8090a0")));
  b.register("rokku", b.box("rokku", [0.8, 0.1, 0.8], [0, 0.05, 8], b.mat("#707070")));
  b.register("kuruma", b.box("kuruma", [0.3, 0.3, 3.0], [3.5, 0.15, 10], b.mat("#c0b020")));
  b.register("kanban", b.box("kanban", [1.2, 1.6, 0.1], [-4, 0.8, 12], b.mat("#2050a0")));
  b.sign("cp-s", ["駐車場", "出庫の際は　精算を　お済ませください　（本日　満車）"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#203860", fg: "#f0f8ff" });
  b.lamp("cp", [0, 4.8, 4.8], "#d0e8ff", 0.09, 6, true);
  b.lamp("cp", [0, 4.8, 11.2], "#d0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cp-hito", [0.0, 0, 14.4], { ...fig, cloth: "#05060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cp-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
