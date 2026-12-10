import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテルの非常階段の踊り場（x=-2〜2, z=0〜9）。階数表示 kaisuu, 消火栓 shoka, 非常扉 hijoutobira, 踊り場の窓 mado10, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#484844");
  const wall = b.mat("#78786c");
  const ceil = b.mat("#545450");
  b.room("hh", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202020"), { locked: true, interactive: false });
  b.register("kaisuu", b.box("kaisuu", [0.5, 0.4, 0.05], [0, 2.1, 8.85], b.mat("#e8e8e0")));
  b.register("shoka", b.box("shoka", [0.5, 0.8, 0.2], [-1.8, 1.2, 5], b.mat("#c82020")));
  b.register("hijoutobira", b.box("hijoutobira", [1.0, 2.0, 0.1], [1.4, 1.0, 3.5], b.mat("#3a5a40")));
  b.register("mado10", b.box("mado10", [0.05, 1.0, 1.4], [1.95, 1.7, 7], b.mat("#101820")));
  b.sign("hh-s", ["非常口", "押すな　走るな"], [0.8, 0.4], [0, 2.3, 8.9], Math.PI, { bg: "#108040", fg: "#ffffff" });
  b.lamp("hh", [0, 2.4, 3], "#d8e8d8", 0.08, 5, true);
  b.lamp("hh", [0, 2.4, 7], "#d0e0d0", 0.06, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shucchou", [-1.4, 0, 7.8], { ...fig, cloth: "#282820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kurayami", [0, 0, 8.4], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
