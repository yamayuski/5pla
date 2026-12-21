import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の裁縫部屋（x=-3〜3, z=0〜11）。豆腐 tofu, 針山 hariyama, 糸巻き itomaki, 裁ち台 tachi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4a3c");
  const wall = b.mat("#6a5a4a");
  const ceil = b.mat("#241c14");
  b.room("hk", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("tofu", b.box("tofu", [0.5, 0.3, 0.4], [-2.2, 0.9, 3], b.mat("#f4f0e0")));
  b.register("hariyama", b.box("hariyama", [0.3, 0.2, 0.3], [2.3, 0.9, 4.8], b.mat("#c04040")));
  b.register("itomaki", b.box("itomaki", [0.3, 0.3, 0.3], [-2.4, 0.15, 7.2], b.mat("#e0e0e8")));
  b.register("tachi", b.box("tachi", [1.4, 0.8, 0.8], [2.0, 0.4, 9], b.mat("#806040")));
  b.sign("hk-s", ["裁縫部屋", "供養針　一万三千本"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#382c20", fg: "#ffe8c8" });
  b.lamp("hk", [0, 2.4, 3.3], "#ffd0a0", 0.09, 6, true);
  b.lamp("hk", [0, 2.4, 7.699999999999999], "#ffd0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hari-hito", [-1.8, 0, 8.8], { ...fig, cloth: "#18100c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hari-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
