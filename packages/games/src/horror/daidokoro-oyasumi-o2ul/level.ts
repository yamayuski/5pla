import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い一軒家の台所（x=-3〜3, z=0〜12）。冷蔵庫 reizouko3, 流し nagashi, 食卓 shokutaku, 勝手口 katte, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0a8");
  const wall = b.mat("#8a7a60");
  const ceil = b.mat("#b0a888");
  b.room("dd", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("reizouko3", b.box("reizouko3", [0.8, 1.8, 0.8], [-2.0, 0.9, 3.5], b.mat("#e0e0d8")));
  b.register("nagashi", b.box("nagashi", [1.4, 0.9, 0.6], [2.0, 0.45, 5], b.mat("#a0a8a8")));
  b.register("shokutaku", b.box("shokutaku", [1.4, 0.7, 1.0], [-1.0, 0.35, 7.5], b.mat("#7a5a38")));
  b.register("katte", b.box("katte", [0.9, 2.0, 0.1], [2.0, 1.0, 10.5], b.mat("#6a4a30")));
  b.sign("dd-s", ["台所", "夜中の　つまみ食い禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a89868", fg: "#402010" });
  b.lamp("dd", [0, 2.4, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("dd", [0, 2.4, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haha", [1.4, 0, 9.6], { ...fig, cloth: "#e0d8c8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haha2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
