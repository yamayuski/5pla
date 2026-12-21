import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 灯油配送所（x=-3〜3, z=0〜12）。タンク tank1, ゲージ gauge, 配送伝票 denpyo, ポンプ pump, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506068");
  const wall = b.mat("#687880");
  const ceil = b.mat("#2a343a");
  b.room("ty", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080c10"), { locked: true, interactive: false });
  b.register("tank1", b.box("tank1", [1.4, 2.0, 1.4], [-1.8, 1.0, 4], b.mat("#a8b0b0")));
  b.register("gauge", b.box("gauge", [0.3, 0.3, 0.1], [-1.8, 1.5, 3.2], b.mat("#d0d0c0")));
  b.register("denpyo", b.box("denpyo", [0.4, 0.05, 0.3], [2.4, 0.95, 6.5], b.mat("#e0d8c0")));
  b.register("pump", b.box("pump", [0.6, 0.9, 0.5], [2.5, 0.45, 9], b.mat("#c04030")));
  b.sign("ty-s", ["配送所", "灯油　在庫　ゼロ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#305060", fg: "#e8f8ff" });
  b.lamp("ty", [0, 2.8, 3.5999999999999996], "#c0e0f0", 0.09, 6, true);
  b.lamp("ty", [0, 2.8, 8.399999999999999], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tank-hito", [1.6, 0, 9.4], { ...fig, cloth: "#182028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tank-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
