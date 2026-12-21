import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪像制作の仮設小屋（x=-3〜3, z=0〜12）。雪像の模型 mokei, ストーブ stove1, 彫刻刀 chokoku, 日程表 nittei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788898");
  const wall = b.mat("#98a8b8");
  const ceil = b.mat("#485058");
  b.room("ss", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0e14"), { locked: true, interactive: false });
  b.register("mokei", b.box("mokei", [0.8, 1.0, 0.8], [-2.3, 0.5, 3.5], b.mat("#e8f0f8")));
  b.register("stove1", b.box("stove1", [0.6, 0.9, 0.6], [2.4, 0.45, 5], b.mat("#404040")));
  b.register("chokoku", b.box("chokoku", [0.4, 0.05, 0.3], [-2.4, 0.95, 8], b.mat("#b0b0b0")));
  b.register("nittei", b.box("nittei", [0.9, 0.7, 0.05], [2.8, 1.6, 9.5], b.mat("#e8e4d0")));
  b.sign("ss-s", ["仮設小屋", "雪像　完成前夜"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#486078", fg: "#f0faff" });
  b.lamp("ss", [0, 2.8, 3.5999999999999996], "#d8ecff", 0.09, 6, true);
  b.lamp("ss", [0, 2.8, 8.399999999999999], "#d8ecff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuki-zou", [1.6, 0, 9.6], { ...fig, cloth: "#f0f4f8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuki-zou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
