import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 非常階段の踊り場（x=-2〜2, z=0〜9）。消火器 shouka、階数表示 kaisuu、非常ベル hijobell、手すり tesuri、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484a48");
  const wall = b.mat("#686a66");
  const ceil = b.mat("#343634");
  b.room("ky2", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#121412"), { locked: true, interactive: false });
  b.register("shouka", b.cylinder("shouka", 0.12, 0.5, [-1.6, 0.25, 4], b.mat("#c02020")));
  b.register("kaisuu", b.box("kaisuu", [0.6, 0.4, 0.05], [1.95, 1.8, 4], b.mat("#e0e0d0")));
  b.register("hijobell", b.box("hijobell", [0.3, 0.3, 0.15], [1.9, 1.5, 6.5], b.mat("#d02020")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 3.0], [-1.95, 0.9, 6.5], b.mat("#505050")));
  b.sign("ky2-s", ["非常階段", "物を置かないこと"], [0.8, 0.4], [0, 2.1, 8.9], Math.PI, { bg: "#20a050", fg: "#ffffff" });
  b.lamp("ky2", [0, 2.3, 3], "#c8e0c8", 0.1, 5, true);
  b.lamp("ky2", [0, 2.3, 6], "#c0d8c0", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kaidan-hito", [1.4, 0, 7.6], { ...fig, cloth: "#303230", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kaidan-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0e0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
