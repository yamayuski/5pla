import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 大仏の胎内の細い通路（x=-1.5〜1.5, z=0〜13）。蓮華の灯 renge, 写経台 shakyou, 賽銭箱 saisen, 掌の壁 tenohira, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5030");
  const wall = b.mat("#7a6040");
  const ceil = b.mat("#2a1c0c");
  b.room("db", [0, 0, 6.5], 3, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("renge", b.box("renge", [0.5, 0.4, 0.5], [-1.1, 0.6, 3], b.mat("#e0a0a0")));
  b.register("shakyou", b.box("shakyou", [0.8, 0.5, 0.6], [1.0, 0.25, 5.5], b.mat("#704020")));
  b.register("saisen", b.box("saisen", [0.7, 0.6, 0.5], [-1.0, 0.3, 8], b.mat("#503020")));
  b.register("tenohira", b.box("tenohira", [0.2, 2.0, 2.0], [1.4, 1.2, 10.5], b.mat("#907050")));
  b.sign("db-s", ["胎内", "合掌　私語を慎むこと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#503010", fg: "#ffe8c0" });
  b.lamp("db", [0, 3.1999999999999997, 3.9], "#ffc880", 0.09, 6, true);
  b.lamp("db", [0, 3.1999999999999997, 9.1], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("db-hito", [0.0, 0, 11.6], { ...fig, cloth: "#0a0604", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("db-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
