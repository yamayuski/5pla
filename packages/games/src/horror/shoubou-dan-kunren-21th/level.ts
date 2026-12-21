import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 消防団詰所（x=-2.5〜2.5, z=0〜10）。拍子木 hyoshigi、ホース掛け hose9、半鐘 hanshou、夜警名簿 yakei、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#684030");
  const wall = b.mat("#886050");
  const ceil = b.mat("#503020");
  b.room("sb", [0, 0, 5.0], 5, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#241008"), { locked: true, interactive: false });
  b.register("hyoshigi", b.box("hyoshigi", [0.3, 0.05, 0.1], [0.3, 0.92, 3], b.mat("#a07840")));
  b.register("hose9", b.box("hose9", [1.0, 1.4, 0.4], [-2.2, 0.7, 6], b.mat("#c08030")));
  b.register("hanshou", b.cylinder("hanshou", 0.25, 0.5, [1.5, 2.2, 8], b.mat("#907040")));
  b.register("yakei", b.box("yakei", [0.5, 0.05, 0.4], [1.6, 0.92, 4.5], b.mat("#e8e0c8")));
  b.sign("sb-s", ["火の用心", "夜警当番"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#c03020", fg: "#fff0d8" });
  b.lamp("sb", [0, 2.5, 3], "#f0c890", 0.1, 5, true);
  b.lamp("sb", [0, 2.5, 7], "#e8b878", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dan", [-2.0, 0, 8.4], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dan2", [0, 0, 9.2], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
