import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 風力発電機の頂部ナセル内部（x=-3〜3, z=0〜12）。制御盤 seigyo, 増速機 zousoki, 工具箱 kogubako, 点検表 tenken, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#606870");
  const wall = b.mat("#707880");
  const ceil = b.mat("#262c30");
  b.room("fn", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("seigyo", b.box("seigyo", [0.9, 1.4, 0.4], [-2.5, 0.7, 3], b.mat("#506070")));
  b.register("zousoki", b.box("zousoki", [1.2, 1.0, 2.0], [2.0, 0.5, 6], b.mat("#808890")));
  b.register("kogubako", b.box("kogubako", [0.7, 0.4, 0.4], [-2.3, 0.2, 8], b.mat("#c04020")));
  b.register("tenken", b.box("tenken", [0.4, 0.05, 0.3], [2.4, 0.95, 10], b.mat("#e0e0d0")));
  b.sign("fn-s", ["ナセル", "羽根　停止中　点検作業"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303c48", fg: "#e8f8ff" });
  b.lamp("fn", [0, 2.4, 3.5999999999999996], "#d8f0ff", 0.09, 6, true);
  b.lamp("fn", [0, 2.4, 8.399999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fury-kage", [1.4, 0, 9.8], { ...fig, cloth: "#10161c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fury-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
