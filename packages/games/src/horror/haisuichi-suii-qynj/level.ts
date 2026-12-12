import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 配水池の管理棟（x=-3〜3, z=0〜12）。水位計 suii, 制御盤 seigyo, 点検簿 tenken, 排水弁 haisui, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7a80");
  const wall = b.mat("#8a9aa0");
  const ceil = b.mat("#303c40");
  b.room("hs", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a1014"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.5, 1.6, 0.3], [-2.6, 0.8, 3], b.mat("#406878")));
  b.register("seigyo", b.box("seigyo", [1.0, 1.6, 0.4], [2.5, 0.8, 4.5], b.mat("#708088")));
  b.register("tenken", b.box("tenken", [0.4, 0.05, 0.3], [-2.5, 0.95, 7], b.mat("#e0dcc8")));
  b.register("haisui", b.box("haisui", [0.6, 0.6, 0.6], [2.3, 0.3, 9], b.mat("#503830")));
  b.sign("hs-s", ["配水池", "水位　規定値内"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a6a80", fg: "#e0f8ff" });
  b.lamp("hs", [0, 2.8, 3.5999999999999996], "#b8e8f0", 0.09, 6, true);
  b.lamp("hs", [0, 2.8, 8.399999999999999], "#b8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mizu-hito", [1.8, 0, 9.5], { ...fig, cloth: "#30484c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mizu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
