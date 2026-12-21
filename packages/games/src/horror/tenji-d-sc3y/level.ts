import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公民館の点訳ボランティア室（x=-2〜2, z=0〜10）。点字打機 tenji, 原稿 genko, 本棚 hondana, 点字プリンタ printa, 玄関の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#807868");
  const ceil = b.mat("#0c0a08");
  b.room("tj", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("tenji", b.box("tenji", [0.8, 0.3, 0.5], [-1.2, 0.9, 2.4], b.mat("#505050")));
  b.register("genko", b.box("genko", [0.4, 0.05, 0.3], [-1.2, 1.1, 2.4], b.mat("#f0f0e8")));
  b.register("hondana", b.box("hondana", [1.8, 1.8, 0.4], [1.5, 0.9, 5.0], b.mat("#6a5a3a")));
  b.register("printa", b.box("printa", [1.0, 0.8, 0.8], [-1.4, 0.4, 7.6], b.mat("#707070")));
  b.sign("tj-s", ["点訳室", "点訳　作業　中　静かに　最終　確認"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#0c0a08", fg: "#fff0d0" });
  b.lamp("tj", [0, 2.5999999999999996, 3.0], "#fff0d0", 0.09, 6, true);
  b.lamp("tj", [0, 2.5999999999999996, 7.0], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tj-hito", [0.0, 0, 8.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tj-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
