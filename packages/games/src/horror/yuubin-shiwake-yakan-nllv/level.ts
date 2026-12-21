import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の仕分け室（x=-3〜3, z=0〜13）。仕分け棚 tana, ポスト投函口 toukan, 消印機 keshiin, 配達かご kago, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a50");
  const wall = b.mat("#6a6a5c");
  const ceil = b.mat("#20201a");
  b.room("yb", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("tana", b.box("tana", [1.6, 1.8, 0.4], [-1.8, 0.9, 3.5], b.mat("#806848")));
  b.register("toukan", b.box("toukan", [0.5, 0.3, 0.2], [2.6, 1.0, 5.5], b.mat("#c03030")));
  b.register("keshiin", b.box("keshiin", [0.5, 0.5, 0.5], [-2.3, 0.9, 9], b.mat("#505850")));
  b.register("kago", b.box("kago", [0.8, 0.5, 0.6], [2.3, 0.25, 10.8], b.mat("#908040")));
  b.sign("yb-s", ["仕分け室", "本日の取扱　一万二千通"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#38382c", fg: "#fff8d8" });
  b.lamp("yb", [0, 2.8, 3.9], "#fff0c8", 0.09, 6, true);
  b.lamp("yb", [0, 2.8, 9.1], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yubin-hito", [1.7, 0, 10.8], { ...fig, cloth: "#14140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yubin-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
