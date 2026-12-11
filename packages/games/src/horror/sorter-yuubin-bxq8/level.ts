import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 郵便局の仕分け室（x=-3〜3, z=0〜10）。仕分け棚 shiwake、郵便袋 fukuro、宛名不明箱 fumei、消印機 inkan、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a5a");
  const wall = b.mat("#aa9a78");
  const ceil = b.mat("#6a5c40");
  b.room("sy", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241e14"), { locked: true, interactive: false });
  b.register("shiwake", b.box("shiwake", [2.4, 1.6, 0.5], [-2.0, 0.8, 3], b.mat("#806040")));
  b.register("fukuro", b.box("fukuro", [0.8, 0.7, 0.8], [2.2, 0.35, 4.5], b.mat("#a09070")));
  b.register("fumei", b.box("fumei", [0.7, 0.5, 0.5], [2.2, 0.95, 7], b.mat("#c0b090")));
  b.register("inkan", b.box("inkan", [0.5, 0.4, 0.4], [-2.4, 0.9, 8], b.mat("#404040")));
  b.sign("sy-s", ["仕分け室", "年末年始　特別配達"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#c03020", fg: "#ffffff" });
  b.lamp("sy", [0, 2.5999999999999996, 3.0], "#f0e0b0", 0.09, 6, true);
  b.lamp("sy", [0, 2.5999999999999996, 7.0], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haitatsu", [1.6, 0, 8.6], { ...fig, cloth: "#304030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haitatsu2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
