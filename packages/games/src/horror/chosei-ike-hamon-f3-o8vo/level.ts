import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 調整池の管理通路（x=-3〜3, z=0〜12）。放水ゲート gate, 水位計 suii, 操作盤 sosa, 手すり tesuri, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505c60");
  const wall = b.mat("#606c70");
  const ceil = b.mat("#2c3438");
  b.room("ch", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("gate", b.box("gate", [2.0, 2.4, 0.4], [-1.6, 1.2, 3], b.mat("#607078")));
  b.register("suii", b.box("suii", [0.3, 2.0, 0.2], [2.6, 1.0, 5], b.mat("#d0c060")));
  b.register("sosa", b.box("sosa", [0.8, 1.2, 0.5], [-2.5, 0.6, 7], b.mat("#506060")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 3.0], [2.9, 0.5, 9], b.mat("#808888")));
  b.sign("ch-s", ["調整池", "警告　増水時　急に　放水します　（立入禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304048", fg: "#e0f4ff" });
  b.lamp("ch", [0, 3.0, 3.5999999999999996], "#c0e0f0", 0.09, 6, true);
  b.lamp("ch", [0, 3.0, 8.399999999999999], "#c0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ch-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ch-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
