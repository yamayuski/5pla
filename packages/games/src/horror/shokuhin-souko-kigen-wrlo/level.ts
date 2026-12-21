import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 深夜のスーパーの売り場（x=-3〜3, z=0〜12）。惣菜の棚 souzai, レジ reji2, 冷蔵ケース reizou2, カート cart, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c0");
  const wall = b.mat("#8a9080");
  const ceil = b.mat("#b0b8a8");
  b.room("sh", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080a"), { locked: true, interactive: false });
  b.register("souzai", b.box("souzai", [1.6, 1.2, 0.6], [-2.0, 0.6, 3.5], b.mat("#c8a860")));
  b.register("reji2", b.box("reji2", [1.2, 0.9, 0.8], [2.2, 0.45, 5], b.mat("#5a6a7a")));
  b.register("reizou2", b.box("reizou2", [2.0, 1.2, 0.8], [-1.8, 0.6, 8], b.mat("#a8c8d8")));
  b.register("cart", b.box("cart", [0.6, 0.9, 1.0], [2.2, 0.45, 8.5], b.mat("#8a8a8a")));
  b.sign("sh-s", ["売り場", "値引き　二十三時から"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d04030", fg: "#ffffff" });
  b.lamp("sh", [0, 3.0, 3.5999999999999996], "#e0f0e0", 0.09, 6, true);
  b.lamp("sh", [0, 3.0, 8.399999999999999], "#e0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku5", [1.6, 0, 9.8], { ...fig, cloth: "#3a3a3a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku6", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
