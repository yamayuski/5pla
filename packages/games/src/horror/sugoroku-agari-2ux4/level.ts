import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 正月の古い二階座敷（x=-3〜3, z=0〜11）。絵双六の盤 sugoroku, サイコロ saikoro, 駒 koma, こたつ kotatsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a6048");
  const wall = b.mat("#907458");
  const ceil = b.mat("#34281c");
  b.room("sg", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("sugoroku", b.box("sugoroku", [1.4, 0.05, 1.4], [-1.2, 0.4, 3.5], b.mat("#e0c8a0")));
  b.register("saikoro", b.box("saikoro", [0.15, 0.15, 0.15], [2.5, 0.95, 4.5], b.mat("#f0f0f0")));
  b.register("koma", b.box("koma", [0.1, 0.2, 0.1], [-2.5, 0.95, 7], b.mat("#c03030")));
  b.register("kotatsu", b.box("kotatsu", [1.2, 0.4, 1.2], [2.2, 0.2, 8.5], b.mat("#806048")));
  b.sign("sg-s", ["座敷", "正月　双六　あがり　ふりだし"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#604028", fg: "#fff0d8" });
  b.lamp("sg", [0, 2.4, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sugo-shiro", [1.6, 0, 9.0], { ...fig, cloth: "#f0e8e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sugo-shiro2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
