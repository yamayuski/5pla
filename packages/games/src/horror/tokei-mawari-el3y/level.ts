import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 時計修理工房（x=-3〜3, z=0〜10）。作業台 bench3、柱時計 grand、預かり棚 claim、拡大鏡 loupe、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#503c28");
  const wall = b.mat("#7a6048");
  const ceil = b.mat("#604830");
  b.room("clock", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#402818"), { locked: true, interactive: false });
  b.register("bench3", b.box("bench3", [1.6, 0.9, 0.8], [-2.2, 0.45, 3], b.mat("#6a4a2a")));
  b.register("grand", b.box("grand", [0.6, 2.0, 0.4], [2.6, 1.0, 4], b.mat("#3a2418")));
  b.register("claim", b.box("claim", [0.5, 1.8, 2.0], [-2.7, 0.9, 7.5], b.mat("#5a4028")));
  b.register("loupe", b.cylinder("loupe", 0.1, 0.3, [-2.2, 1.0, 3], b.mat("#a0a0a8")));
  b.sign("clk", ["２：１７", "あと　四十三分"], [0.8, 0.4], [0, 2.0, 9.9], Math.PI, { bg: "#180c04", fg: "#ffc860" });
  b.lamp("clock", [0, 2.4, 3.5], "#ffc880", 0.2, 6, true);
  b.lamp("clock", [0, 2.4, 7.5], "#ffb868", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("master", [-2.2, 0, 4.4], { ...fig, cloth: "#4a3a30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hand", [0, 0, 9.4], { ...fig, cloth: "#101010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
