import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ホテルの非常階段の踊り場（x=-2〜2, z=0〜12）。階数表示 kaisuu, 消火栓 shokasen, 誘導灯 yuudou, 手すり tesuri, 一階の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#4a4a48");
  const ceil = b.mat("#060606");
  b.room("bh", [0, 0, 6.0], 4, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("kaisuu", b.box("kaisuu", [0.6, 0.4, 0.1], [-1.8, 1.8, 2.6], b.mat("#d03020")));
  b.register("shokasen", b.box("shokasen", [0.6, 0.9, 0.3], [1.8, 1.0, 4.8], b.mat("#b03020")));
  b.register("yuudou", b.box("yuudou", [0.8, 0.3, 0.1], [-1.8, 2.4, 7.0], b.mat("#20c060")));
  b.register("tesuri", b.box("tesuri", [0.1, 0.8, 3.0], [1.9, 0.9, 9.0], b.mat("#404040")));
  b.sign("bh-s", ["階段", "非常口　１Ｆ　下へ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#060606", fg: "#a0e0a0" });
  b.lamp("bh", [0, 2.5999999999999996, 3.5999999999999996], "#a0e0a0", 0.09, 6, true);
  b.lamp("bh", [0, 2.5999999999999996, 8.399999999999999], "#a0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bh-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010101", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bh-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
