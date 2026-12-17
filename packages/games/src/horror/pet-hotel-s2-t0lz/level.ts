import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ペットホテルの犬舎（x=-2.5〜2.5, z=0〜11）。ケージ kooji, 餌台 esa, 給水器 kyusui, 監視モニター monita, 事務室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0b8a8");
  const wall = b.mat("#8a8070");
  const ceil = b.mat("#d8d0c0");
  b.room("ph", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("kooji", b.box("kooji", [1.0, 0.9, 0.8], [-1.8, 0.45, 3], b.mat("#808890")));
  b.register("esa", b.box("esa", [0.6, 0.4, 0.4], [1.8, 0.2, 5], b.mat("#a04030")));
  b.register("kyusui", b.box("kyusui", [0.2, 0.5, 0.1], [-2.2, 0.9, 7], b.mat("#80a0c0")));
  b.register("monita", b.box("monita", [0.6, 0.4, 0.1], [1.8, 1.3, 9], b.mat("#202020")));
  b.sign("ph-s", ["犬舎", "夜間見回り　静かに　犬が　起きます"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#806040", fg: "#fff8e8" });
  b.lamp("ph", [0, 2.5999999999999996, 3.3], "#fff0d8", 0.09, 6, true);
  b.lamp("ph", [0, 2.5999999999999996, 7.699999999999999], "#fff0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ph-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ph-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
