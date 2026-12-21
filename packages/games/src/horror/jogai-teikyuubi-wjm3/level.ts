import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 除雪基地の車庫と待機室（x=-3〜3, z=0〜12）。除雪車 josetsu, 無線機 musen, 凍結防止剤の袋 fukuro, 日報 nippo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7078");
  const wall = b.mat("#8a9098");
  const ceil = b.mat("#40464c");
  b.room("jj", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1014"), { locked: true, interactive: false });
  b.register("josetsu", b.box("josetsu", [1.8, 1.8, 3.6], [-1.8, 0.9, 5], b.mat("#c07020")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.3], [2.5, 1.0, 3], b.mat("#303840")));
  b.register("fukuro", b.box("fukuro", [0.8, 0.6, 0.5], [2.3, 0.3, 7.5], b.mat("#d8d8c8")));
  b.register("nippo", b.box("nippo", [0.4, 0.05, 0.3], [-2.5, 1.0, 8.5], b.mat("#e8e0c8")));
  b.sign("jj-s", ["除雪基地", "出動待機　夜間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c07020", fg: "#ffffff" });
  b.lamp("jj", [0, 3.1999999999999997, 3.5999999999999996], "#e0f0ff", 0.09, 6, true);
  b.lamp("jj", [0, 3.1999999999999997, 8.399999999999999], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("unten", [1.6, 0, 9.8], { ...fig, cloth: "#d0d0d8", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("unten2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
