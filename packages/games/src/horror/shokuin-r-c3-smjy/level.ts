import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の職員室（x=-3〜3, z=0〜12）。出席簿棚 bo, 教員の机 tsukue, 校内放送盤 housou, 黒板 kokuban, 職員室の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#908c78");
  const wall = b.mat("#a09c88");
  const ceil = b.mat("#484438");
  b.room("sr", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("bo", b.box("bo", [0.5, 1.8, 1.2], [-2.7, 0.9, 3], b.mat("#705840")));
  b.register("tsukue", b.box("tsukue", [1.4, 0.8, 0.8], [1.8, 0.4, 5], b.mat("#806848")));
  b.register("housou", b.box("housou", [0.5, 0.4, 0.3], [-2.0, 1.0, 8], b.mat("#303030")));
  b.register("kokuban", b.box("kokuban", [2.0, 1.2, 0.1], [1.5, 1.6, 11.5], b.mat("#183020")));
  b.sign("sr-s", ["職員室", "当直者は　名簿に　署名すること"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#302c20", fg: "#f0ecc8" });
  b.lamp("sr", [0, 2.8, 3.5999999999999996], "#f0ecd0", 0.09, 6, true);
  b.lamp("sr", [0, 2.8, 8.399999999999999], "#f0ecd0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
