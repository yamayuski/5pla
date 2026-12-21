import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下排水ポンプ場の制御室（x=-3〜3, z=0〜11）。水位計 suii, 制御盤 seigyo, ポンプ槽 pump, 非常ベル hijobell, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58605c");
  const wall = b.mat("#68706c");
  const ceil = b.mat("#283030");
  b.room("hp", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030505"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.3, 1.2, 0.1], [-2.8, 1.3, 2.5], b.mat("#a0a8a0")));
  b.register("seigyo", b.box("seigyo", [1.4, 1.6, 0.5], [2.4, 0.8, 4.5], b.mat("#3a4a40")));
  b.register("pump", b.box("pump", [1.6, 0.3, 1.6], [-1.8, 0.15, 7], b.mat("#202c30")));
  b.register("hijobell", b.box("hijobell", [0.25, 0.25, 0.15], [2.8, 1.6, 9], b.mat("#c03030")));
  b.sign("hp-s", ["ポンプ場", "警報　水位上昇　立入禁止区域　（作業員退避済）"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304840", fg: "#d0f4e0" });
  b.lamp("hp", [0, 2.4, 3.3], "#a0d0c0", 0.09, 6, true);
  b.lamp("hp", [0, 2.4, 7.699999999999999], "#a0d0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hp-hito", [0.0, 0, 9.6], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hp-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
