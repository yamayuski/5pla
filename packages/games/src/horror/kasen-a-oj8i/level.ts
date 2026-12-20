import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の遊歩道と観測小屋（x=-2.5〜2.5, z=0〜12）。水位計 suii, 土嚢 donou, ベンチ bench, 観測小屋 koya, 堤防の階段 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6050");
  const wall = b.mat("#3a4030");
  const ceil = b.mat("#04060a");
  b.room("ks", [0, 0, 6.0], 5, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.3, 2.2, 0.2], [-2.0, 1.1, 2.4], b.mat("#e0e0e0")));
  b.register("donou", b.box("donou", [1.6, 0.5, 0.8], [1.6, 0.25, 4.4], b.mat("#8a7a5a")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [-1.6, 0.25, 6.4], b.mat("#5a5a50")));
  b.register("koya", b.box("koya", [1.2, 1.8, 1.2], [1.8, 0.9, 8.4], b.mat("#707880")));
  b.sign("ks-s", ["遊歩道", "増水時　河川敷　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#04060a", fg: "#c0d8f0" });
  b.lamp("ks", [0, 3.8, 3.5999999999999996], "#c0d8f0", 0.09, 6, true);
  b.lamp("ks", [0, 3.8, 8.399999999999999], "#c0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
