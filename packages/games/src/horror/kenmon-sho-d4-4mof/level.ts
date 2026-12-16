import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 検問所の小屋と遮断機の前（x=-2.5〜2.5, z=0〜11）。通行記録 kiroku, 遮断機の操作 shadanki, ストーブ stove, 無線機 musen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707880");
  const wall = b.mat("#808890");
  const ceil = b.mat("#303840");
  b.room("km", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("kiroku", b.box("kiroku", [0.8, 0.1, 0.6], [-2.1, 0.9, 2.5], b.mat("#d0c8a0")));
  b.register("shadanki", b.box("shadanki", [0.6, 1.0, 0.5], [2.0, 0.5, 5], b.mat("#a0a030")));
  b.register("stove", b.box("stove", [0.6, 0.8, 0.6], [-2.0, 0.4, 7.5], b.mat("#804020")));
  b.register("musen", b.box("musen", [0.5, 0.3, 0.4], [2.1, 1.0, 9], b.mat("#303030")));
  b.sign("km-s", ["検問所", "夜間通行止め　雪のため"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304050", fg: "#e8f8ff" });
  b.lamp("km", [0, 2.5999999999999996, 3.3], "#fff0c0", 0.09, 6, true);
  b.lamp("km", [0, 2.5999999999999996, 7.699999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("km-hito", [0.0, 0, 9.6], { ...fig, cloth: "#06080c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("km-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
