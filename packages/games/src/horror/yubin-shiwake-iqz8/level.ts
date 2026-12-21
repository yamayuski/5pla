import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の仕分け室（x=-3.5〜3.5, z=0〜12）。仕分け棚 shiwake, 不明郵便箱 fumei, 消印機 keshiin, 配達地図 chizu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c4c3c");
  const wall = b.mat("#8a8a70");
  const ceil = b.mat("#605f4c");
  b.room("ys", [0, 0, 6.0], 7, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282820"), { locked: true, interactive: false });
  b.register("shiwake", b.box("shiwake", [0.5, 1.6, 3.0], [-3.2, 0.8, 4.5], b.mat("#8a7a58")));
  b.register("fumei", b.box("fumei", [0.8, 0.5, 0.6], [1.5, 0.25, 4], b.mat("#c8a868")));
  b.register("keshiin", b.box("keshiin", [0.5, 0.4, 0.5], [2.4, 0.95, 7], b.mat("#383838")));
  b.register("chizu", b.box("chizu", [1.4, 1.0, 0.05], [0, 1.7, 11.9], b.mat("#e8e0c0")));
  b.sign("ys-s", ["年末年始　特別体制", "誤配　ゼロ"], [0.9, 0.5], [0, 2.4, 11.9], Math.PI, { bg: "#c01818", fg: "#ffffff" });
  b.lamp("ys", [0, 2.7, 4], "#f0f0d8", 0.14, 7, true);
  b.lamp("ys", [0, 2.7, 9], "#e8e8d0", 0.12, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haitatsu", [2.5, 0, 9.5], { ...fig, cloth: "#2c2c20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tegamiotoko", [0, 0, 10.8], { ...fig, cloth: "#100e08", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
