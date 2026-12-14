import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 丘の養蜂場と作業小屋（x=-3〜3, z=0〜12）。巣箱 subako, 燻煙器 kunen, 蜜枠 mitsuwaku, 防護帽 boguu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a28");
  const wall = b.mat("#7a6a34");
  const ceil = b.mat("#2a2208");
  b.room("yb", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060400"), { locked: true, interactive: false });
  b.register("subako", b.box("subako", [0.8, 0.7, 0.6], [-2.0, 0.35, 3], b.mat("#c8a850")));
  b.register("kunen", b.box("kunen", [0.25, 0.4, 0.25], [2.4, 0.2, 5], b.mat("#808080")));
  b.register("mitsuwaku", b.box("mitsuwaku", [0.5, 0.4, 0.05], [-2.5, 1.1, 8], b.mat("#e0b020")));
  b.register("boguu", b.box("boguu", [0.4, 0.3, 0.4], [2.4, 1.3, 9.8], b.mat("#e8e8e0")));
  b.sign("yb-s", ["作業小屋", "今季の採蜜　三十二枠"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403010", fg: "#ffeea0" });
  b.lamp("yb", [0, 2.5999999999999996, 3.5999999999999996], "#ffd860", 0.09, 6, true);
  b.lamp("yb", [0, 2.5999999999999996, 8.399999999999999], "#ffd860", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("youhou-hito", [1.8, 0, 9.4], { ...fig, cloth: "#1c1608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("youhou-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
