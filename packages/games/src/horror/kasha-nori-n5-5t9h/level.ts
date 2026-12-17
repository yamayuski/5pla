import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 機関車の運転台と通路（x=-1.5〜1.5, z=0〜10）。ブレーキ弁 burekii, 速度計 sokudo, 信号表示 shingou, 乗務員室の戸棚 todana, 後部扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#606860");
  const ceil = b.mat("#202420");
  b.room("kr", [0, 0, 5.0], 3, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("burekii", b.box("burekii", [0.3, 0.9, 0.3], [-1.0, 0.45, 3], b.mat("#a0a0a0")));
  b.register("sokudo", b.box("sokudo", [0.1, 0.5, 0.5], [1.4, 1.3, 5], b.mat("#d0d0c0")));
  b.register("shingou", b.box("shingou", [0.1, 0.4, 0.6], [-1.4, 1.6, 6.5], b.mat("#303830")));
  b.register("todana", b.box("todana", [0.5, 1.4, 0.5], [1.2, 0.7, 8.5], b.mat("#505040")));
  b.sign("kr-s", ["運転台", "停車中　動かすな"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#303828", fg: "#e0f0d0" });
  b.lamp("kr", [0, 2.1999999999999997, 3.0], "#ffe8a0", 0.09, 6, true);
  b.lamp("kr", [0, 2.1999999999999997, 7.0], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 8.6], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
