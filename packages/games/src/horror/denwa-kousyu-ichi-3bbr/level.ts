import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前の電話ボックス群（x=-3〜3, z=0〜12）。公衆電話 denwa, 受話器 juwaki, テレカ機 terekaki, 電話帳 chou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c40");
  const wall = b.mat("#505860");
  const ceil = b.mat("#1c2024");
  b.room("dk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.5, 1.2, 0.4], [-2.6, 0.9, 3], b.mat("#206020")));
  b.register("juwaki", b.box("juwaki", [0.15, 0.4, 0.1], [2.6, 1.3, 4.5], b.mat("#303030")));
  b.register("terekaki", b.box("terekaki", [0.4, 0.3, 0.2], [-2.8, 1.5, 7], b.mat("#505050")));
  b.register("chou", b.box("chou", [0.4, 0.1, 0.3], [2.5, 0.9, 9], b.mat("#c8b860")));
  b.sign("dk-s", ["駅前", "通話　三分"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#202820", fg: "#c0ffc0" });
  b.lamp("dk", [0, 2.8, 3.5999999999999996], "#b0e8b0", 0.09, 6, true);
  b.lamp("dk", [0, 2.8, 8.399999999999999], "#b0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("denwa-hito", [1.6, 0, 9.5], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("denwa-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
