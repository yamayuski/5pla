import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 立体駐車場の三階フロアと精算機（x=-3〜3, z=0〜13）。精算機 seisan, 柱 hashira, 車 kuruma, 料金表 ryoukin, 階段室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808078");
  const wall = b.mat("#505048");
  const ceil = b.mat("#06080a");
  b.room("cj", [0, 0, 6.5], 6, 13, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.8, 1.4, 0.5], [-2.2, 0.7, 2.6], b.mat("#506070")));
  b.register("hashira", b.box("hashira", [0.6, 2.4, 0.6], [2.0, 1.2, 5.4], b.mat("#706c60")));
  b.register("kuruma", b.box("kuruma", [1.8, 1.4, 4.0], [-1.8, 0.7, 8.0], b.mat("#303a48")));
  b.register("ryoukin", b.box("ryoukin", [1.2, 1.0, 0.1], [2.4, 1.2, 10.4], b.mat("#c0c0a0")));
  b.sign("cj-s", ["三階", "出庫　前　に　精算　を　お願い　します"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#06080a", fg: "#e0e8c0" });
  b.lamp("cj", [0, 2.1999999999999997, 3.9], "#e0e8c0", 0.09, 6, true);
  b.lamp("cj", [0, 2.1999999999999997, 9.1], "#e0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cj-hito", [0.0, 0, 11.4], { ...fig, cloth: "#010201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cj-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
