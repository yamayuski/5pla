import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 介護施設の廊下（x=-2〜2, z=0〜17）。ナースコール盤 koru, 車椅子 kuruma, 洗濯カート cart, 空室の扉 empty, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d0");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#808880");
  b.room("nk", [0, 0, 8.5], 4, 17, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("koru", b.box("koru", [0.8, 0.5, 0.1], [-1.9, 1.5, 3], b.mat("#f0f0f0")));
  b.register("kuruma", b.box("kuruma", [0.6, 0.9, 0.8], [1.2, 0.45, 6], b.mat("#404040")));
  b.register("cart", b.box("cart", [0.8, 1.0, 0.6], [-1.2, 0.5, 10], b.mat("#a0b0c0")));
  b.register("empty", b.box("empty", [0.1, 2.0, 0.9], [1.9, 1.0, 13], b.mat("#b0a080")));
  b.sign("nk-s", ["介護棟", "夜間巡回　二時間ごと　（記録必須）"], [0.9, 0.45], [0, 2.3, 16.9], Math.PI, { bg: "#306040", fg: "#f0fff4" });
  b.lamp("nk", [0, 2.5999999999999996, 5.1], "#f0fff0", 0.09, 6, true);
  b.lamp("nk", [0, 2.5999999999999996, 11.899999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 15.6], { ...fig, cloth: "#06100a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 16.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
