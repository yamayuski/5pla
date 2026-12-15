import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 卸売市場の搬入口（x=-3.5〜3.5, z=0〜13）。冷凍トラック torakku, 発泡スチロール箱 hako, 伝票 denpyo, フォークリフト forku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9aa0a8");
  const wall = b.mat("#6a7078");
  const ceil = b.mat("#383c40");
  b.room("ir", [0, 0, 6.5], 7, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("torakku", b.box("torakku", [2.0, 2.2, 3.0], [-2, 1.1, 4], b.mat("#d8e0e8")));
  b.register("hako", b.box("hako", [1.0, 0.6, 0.6], [2.4, 0.3, 5], b.mat("#f0f0e8")));
  b.register("denpyo", b.box("denpyo", [0.7, 0.5, 0.05], [3.4, 1.4, 8], b.mat("#e8e8d0")));
  b.register("forku", b.box("forku", [1.0, 1.4, 1.6], [-2.6, 0.7, 9], b.mat("#d0a020")));
  b.sign("ir-s", ["搬入口", "搬入　午前四時まで"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303840", fg: "#e8f4ff" });
  b.lamp("ir", [0, 3.8, 3.9], "#e0f0ff", 0.09, 6, true);
  b.lamp("ir", [0, 3.8, 9.1], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ir-hito", [0.0, 0, 11.4], { ...fig, cloth: "#060810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ir-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
