import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪原のかまくらの中（x=-3〜3, z=0〜10）。かまくらの入り口 iriguchi, 七輪 shichirin, 餅 mochi, 子供の長靴 nagagutsu2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0c8d0");
  const wall = b.mat("#d0d8e0");
  const ceil = b.mat("#707880");
  b.room("km", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101418"), { locked: true, interactive: false });
  b.register("iriguchi", b.box("iriguchi", [1.2, 1.2, 0.4], [-1.8, 0.6, 2.5], b.mat("#e0e8f0")));
  b.register("shichirin", b.box("shichirin", [0.5, 0.4, 0.5], [2.4, 0.2, 4.5], b.mat("#403028")));
  b.register("mochi", b.box("mochi", [0.4, 0.1, 0.4], [-2.4, 0.5, 7], b.mat("#f4f4ec")));
  b.register("nagagutsu2", b.box("nagagutsu2", [0.3, 0.3, 0.3], [2.5, 0.15, 8.5], b.mat("#c04040")));
  b.sign("km-s", ["かまくら", "夜　留守番　子供　三人"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a0a8b0", fg: "#102030" });
  b.lamp("km", [0, 2.4, 3.0], "#ffc890", 0.09, 6, true);
  b.lamp("km", [0, 2.4, 7.0], "#ffc890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kama-kodomo", [-1.6, 0, 7.6], { ...fig, cloth: "#e0e8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kama-kodomo2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
