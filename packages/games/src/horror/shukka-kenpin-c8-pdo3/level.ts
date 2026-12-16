import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 人形工場の検品ライン（x=-3〜3, z=0〜12）。ベルトコンベア beruto, 検品台 kenpin, 不良品箱 furyo, タイムカード jikoku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788078");
  const wall = b.mat("#889088");
  const ceil = b.mat("#404840");
  b.room("sk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030403"), { locked: true, interactive: false });
  b.register("beruto", b.box("beruto", [1.0, 0.3, 6.0], [0, 0.55, 5], b.mat("#303030")));
  b.register("kenpin", b.box("kenpin", [1.4, 0.9, 0.7], [-2.0, 0.45, 3.5], b.mat("#a0a898")));
  b.register("furyo", b.box("furyo", [0.9, 0.6, 0.7], [2.4, 0.3, 6.5], b.mat("#903030")));
  b.register("jikoku", b.box("jikoku", [0.4, 0.5, 0.1], [-2.8, 1.4, 9], b.mat("#d0d0c0")));
  b.sign("sk-s", ["検品ライン", "不良品は　その場で　除外　（ライン停止　禁止）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#384038", fg: "#e8fff0" });
  b.lamp("sk", [0, 2.8, 3.5999999999999996], "#d8f0e0", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 8.399999999999999], "#d8f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
