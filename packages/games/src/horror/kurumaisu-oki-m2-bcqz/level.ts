import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院の夜間廊下（x=-2.5〜2.5, z=0〜14）。車椅子 kuruma, 点滴台 tenteki, 受付カウンター uketsuke, エレベーター elevator, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808c88");
  const wall = b.mat("#909c98");
  const ceil = b.mat("#404c48");
  b.room("kr2", [0, 0, 7.0], 5, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030404"), { locked: true, interactive: false });
  b.register("kuruma", b.box("kuruma", [0.7, 0.9, 1.0], [-2.0, 0.45, 3], b.mat("#505860")));
  b.register("tenteki", b.box("tenteki", [0.2, 1.8, 0.2], [1.8, 0.9, 5], b.mat("#a0a8a8")));
  b.register("uketsuke", b.box("uketsuke", [1.8, 1.0, 0.6], [-1.6, 0.5, 8], b.mat("#b0b8b4")));
  b.register("elevator", b.box("elevator", [1.4, 2.2, 0.2], [1.6, 1.1, 10], b.mat("#606868")));
  b.sign("kr2-s", ["病院", "夜間　面会　禁止　（車椅子は　元の位置へ）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#406058", fg: "#e0fff4" });
  b.lamp("kr2", [0, 2.5999999999999996, 4.2], "#d8fff0", 0.09, 6, true);
  b.lamp("kr2", [0, 2.5999999999999996, 9.799999999999999], "#d8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr2-hito", [0.0, 0, 12.6], { ...fig, cloth: "#060808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr2-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
