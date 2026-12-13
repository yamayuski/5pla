import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪の集落の最後の家の、軒先と土間（x=-3〜3, z=0〜11）。灯油タンク tank, ポンプ pump, 伝票 denpyo, 石油ストーブ stove, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6258");
  const wall = b.mat("#7a7268");
  const ceil = b.mat("#282420");
  b.room("th", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("tank", b.box("tank", [0.8, 1.0, 0.8], [-2.2, 0.5, 3], b.mat("#c04030")));
  b.register("pump", b.box("pump", [0.3, 0.5, 0.3], [2.4, 0.9, 4.8], b.mat("#a09890")));
  b.register("denpyo", b.box("denpyo", [0.4, 0.03, 0.3], [-2.5, 0.9, 7.5], b.mat("#e8e0c8")));
  b.register("stove", b.box("stove", [0.6, 0.8, 0.5], [2.3, 0.4, 9.2], b.mat("#908078")));
  b.sign("th-s", ["土間", "灯油　十八リットル　三缶"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383028", fg: "#ffe8c8" });
  b.lamp("th", [0, 2.4, 3.3], "#ffb060", 0.09, 6, true);
  b.lamp("th", [0, 2.4, 7.699999999999999], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("touyu-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#181008", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("touyu-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
