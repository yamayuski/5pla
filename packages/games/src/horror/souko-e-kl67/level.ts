import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 物流センターの冷凍倉庫（x=-2.5〜2.5, z=0〜12）。ハンディ端末 handy, パレット palette, 棚 tana, 温度計 ondo, 防寒扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0b0b8");
  const wall = b.mat("#7890a0");
  const ceil = b.mat("#0c1418");
  b.room("sg", [0, 0, 6.0], 5, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("handy", b.box("handy", [0.2, 0.3, 0.1], [-2.0, 1.0, 2.2], b.mat("#303840")));
  b.register("palette", b.box("palette", [1.2, 0.3, 1.2], [1.4, 0.15, 4.4], b.mat("#8a6a3a")));
  b.register("tana", b.box("tana", [0.6, 2.8, 3.0], [-2.0, 1.4, 6.6], b.mat("#6a7a8a")));
  b.register("ondo", b.box("ondo", [0.4, 0.5, 0.1], [2.2, 1.6, 8.8], b.mat("#e0e0e0")));
  b.sign("sg-s", ["冷凍倉庫", "氷点下　三十度　防寒着　着用"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0c1418", fg: "#d8f0ff" });
  b.lamp("sg", [0, 3.1999999999999997, 3.5999999999999996], "#d8f0ff", 0.09, 6, true);
  b.lamp("sg", [0, 3.1999999999999997, 8.399999999999999], "#d8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 10.4], { ...fig, cloth: "#02050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
