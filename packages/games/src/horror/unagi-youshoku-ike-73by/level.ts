import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 養殖場の管理室（x=-3〜3, z=0〜12）。池 ike, 水温計 suion, 餌槽 esaso, 収穫網 ami2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#304830");
  const wall = b.mat("#486848");
  const ceil = b.mat("#182818");
  b.room("un", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040804"), { locked: true, interactive: false });
  b.register("ike", b.box("ike", [2.0, 0.2, 1.4], [-1.6, 0.1, 4], b.mat("#203830")));
  b.register("suion", b.box("suion", [0.3, 0.6, 0.2], [2.7, 1.2, 4.5], b.mat("#d0d0c0")));
  b.register("esaso", b.box("esaso", [0.8, 0.5, 0.6], [-2.4, 0.25, 8], b.mat("#605040")));
  b.register("ami2", b.box("ami2", [0.8, 1.4, 0.1], [2.9, 1.4, 9], b.mat("#a0a090")));
  b.sign("un-s", ["養殖場", "夜間管理　水温確認"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#307040", fg: "#f0fff0" });
  b.lamp("un", [0, 2.5999999999999996, 3.5999999999999996], "#b0f0b0", 0.09, 6, true);
  b.lamp("un", [0, 2.5999999999999996, 8.399999999999999], "#b0f0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinobi-un", [1.6, 0, 9.8], { ...fig, cloth: "#101810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinobi-un2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
