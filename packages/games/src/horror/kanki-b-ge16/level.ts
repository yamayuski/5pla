import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い電話局の交換機室（x=-3〜3, z=0〜12）。交換台 kokan, 受話器 juwaki, ケーブル棚 cable, 配線盤 haisen, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#585848");
  const ceil = b.mat("#080a06");
  b.room("kk", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("kokan", b.box("kokan", [2.0, 1.2, 0.8], [-1.6, 0.6, 2.8], b.mat("#404840")));
  b.register("juwaki", b.box("juwaki", [0.2, 0.1, 0.1], [-1.6, 1.25, 2.6], b.mat("#202020")));
  b.register("cable", b.box("cable", [1.8, 2.0, 0.5], [2.2, 1.0, 6.0], b.mat("#504a40")));
  b.register("haisen", b.box("haisen", [1.6, 1.8, 0.3], [-2.6, 0.9, 9.0], b.mat("#606858")));
  b.sign("kk-s", ["交換機室", "保守　点検　通話　中　の　線　に　触れるな"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#080a06", fg: "#d0f0c0" });
  b.lamp("kk", [0, 3.1999999999999997, 3.5999999999999996], "#d0f0c0", 0.09, 6, true);
  b.lamp("kk", [0, 3.1999999999999997, 8.399999999999999], "#d0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
