import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 機関車庫（x=-3.5〜3.5, z=0〜14）。罐 kama、運転台 untendai、汽笛の紐 kiteki、石炭庫 sekitan、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c2c2c");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#303030");
  b.room("kk", [0, 0, 7.0], 7, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181818"), { locked: true, interactive: false });
  b.register("kama", b.cylinder("kama", 1.0, 3.0, [-2.0, 1.5, 6], b.mat("#202020")));
  b.register("untendai", b.box("untendai", [1.0, 1.4, 1.0], [2.0, 0.9, 5], b.mat("#383838")));
  b.register("kiteki", b.box("kiteki", [0.06, 1.0, 0.06], [2.0, 2.3, 7.5], b.mat("#d8c070")));
  b.register("sekitan", b.box("sekitan", [1.8, 1.0, 1.6], [2.4, 0.5, 11], b.mat("#101010")));
  b.sign("kk-s", ["火気厳禁", "保存車両"], [0.8, 0.4], [0, 2.8, 13.9], Math.PI, { bg: "#c8c030", fg: "#101010" });
  b.lamp("kk", [0, 3.2, 4], "#ffd8a8", 0.18, 9, true);
  b.lamp("kk", [0, 3.2, 10], "#ffc898", 0.16, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kikanshi", [1.6, 0, 9], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kamataki", [0, 0, 13.0], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
