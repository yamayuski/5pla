import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古書在庫倉庫（x=-2.5〜2.5, z=0〜13）。書架 shoka, 値付け台 nezuke, 台車 daisha, 梯子 hashigo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#2a2010");
  b.room("fh", [0, 0, 6.5], 5, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [0.5, 2.2, 3.0], [-2.2, 1.1, 4], b.mat("#604020")));
  b.register("nezuke", b.box("nezuke", [1.2, 0.9, 0.7], [1.6, 0.45, 6], b.mat("#907040")));
  b.register("daisha", b.box("daisha", [0.8, 0.8, 1.2], [-1.4, 0.4, 9], b.mat("#606060")));
  b.register("hashigo", b.box("hashigo", [0.6, 2.4, 0.1], [2.2, 1.2, 10.5], b.mat("#a08050")));
  b.sign("fh-s", ["倉庫", "値付け前の本は　触れぬこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#504020", fg: "#fff8d8" });
  b.lamp("fh", [0, 3.1999999999999997, 3.9], "#fff0c0", 0.09, 6, true);
  b.lamp("fh", [0, 3.1999999999999997, 9.1], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fh-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fh-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
