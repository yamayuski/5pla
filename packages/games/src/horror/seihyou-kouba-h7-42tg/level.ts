import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製氷工場の貯氷庫（x=-3〜3, z=0〜12）。氷柱 hyochu, 製氷槽 seihyo, 搬送レール rail, 温度計 ondokei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8d0e0");
  const wall = b.mat("#c8e0f0");
  const ceil = b.mat("#5a7488");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("hyochu", b.box("hyochu", [0.8, 2.2, 0.8], [-2.0, 1.1, 3], b.mat("#c0e0f0")));
  b.register("seihyo", b.box("seihyo", [2.0, 0.9, 1.4], [2.0, 0.45, 5], b.mat("#6a8898")));
  b.register("rail", b.box("rail", [0.2, 0.2, 5.0], [0, 2.6, 7], b.mat("#505860")));
  b.register("ondokei", b.box("ondokei", [0.3, 0.3, 0.05], [-2.9, 1.6, 9], b.mat("#e0e0e0")));
  b.sign("sk-s", ["貯氷庫", "氷柱　搬出中　（危険　立入禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406080", fg: "#e0f4ff" });
  b.lamp("sk", [0, 2.8, 3.5999999999999996], "#d0ecff", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 8.399999999999999], "#d0ecff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.8], { ...fig, cloth: "#060810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
