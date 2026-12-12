import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 琴の稽古場（x=-3〜3, z=0〜12）。琴 koto1, 譜面台 fumen, 爪入れ tsume, 床の間 tokonoma, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a48");
  const wall = b.mat("#807058");
  const ceil = b.mat("#382c20");
  b.room("kk", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("koto1", b.box("koto1", [0.5, 0.3, 2.0], [-1.8, 0.15, 3.5], b.mat("#4a2c20")));
  b.register("fumen", b.box("fumen", [0.5, 1.1, 0.3], [2.5, 0.55, 5], b.mat("#6a5030")));
  b.register("tsume", b.box("tsume", [0.3, 0.1, 0.2], [-2.5, 0.4, 7.5], b.mat("#e0d8c0")));
  b.register("tokonoma", b.box("tokonoma", [1.2, 1.6, 0.3], [2.2, 0.8, 9.5], b.mat("#503828")));
  b.sign("kk-s", ["稽古場", "月例の稽古　休み"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#604830", fg: "#fff0d0" });
  b.lamp("kk", [0, 2.5999999999999996, 3.5999999999999996], "#ffd090", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 8.399999999999999], "#ffd090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("koto-hito", [1.6, 0, 9.0], { ...fig, cloth: "#d8d0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("koto-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
