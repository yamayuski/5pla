import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 鷹匠の小屋（x=-3〜3, z=0〜11）。止まり木 tomarigi, 革手袋 tebukuro, 餌肉 esaniku, 鷹の鈴 suzu2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#584838");
  const wall = b.mat("#786858");
  const ceil = b.mat("#2c2018");
  b.room("tk2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("tomarigi", b.box("tomarigi", [2.0, 0.1, 0.1], [0, 1.4, 3], b.mat("#604830")));
  b.register("tebukuro", b.box("tebukuro", [0.3, 0.1, 0.3], [-2.5, 0.95, 5.5], b.mat("#704020")));
  b.register("esaniku", b.box("esaniku", [0.5, 0.2, 0.4], [2.5, 0.95, 6], b.mat("#a04030")));
  b.register("suzu2", b.box("suzu2", [0.2, 0.2, 0.2], [-2.8, 1.8, 8.5], b.mat("#c8a040")));
  b.sign("tk2-s", ["小屋", "鷹匠　不在"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#806030", fg: "#fff0d8" });
  b.lamp("tk2", [0, 2.5999999999999996, 3.3], "#ffe0b0", 0.09, 6, true);
  b.lamp("tk2", [0, 2.5999999999999996, 7.699999999999999], "#ffe0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("takajou", [1.6, 0, 8.6], { ...fig, cloth: "#201810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("takajou2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
