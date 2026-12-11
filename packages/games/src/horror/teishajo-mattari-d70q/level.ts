import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 貨客船のデッキ（x=-2.5〜2.5, z=0〜12）。乗客名簿 jouhyou、救命胴衣の箱 kyuumei、手摺り tesuri、船鐘 kane、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4850");
  const wall = b.mat("#5c6870");
  const ceil = b.mat("#283038");
  b.room("tj", [0, 0, 6.0], 5, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c1014"), { locked: true, interactive: false });
  b.register("jouhyou", b.box("jouhyou", [0.5, 0.04, 0.4], [-1.8, 0.95, 3], b.mat("#e8e8e0")));
  b.register("kyuumei", b.box("kyuumei", [0.9, 0.6, 0.5], [2.0, 0.3, 5], b.mat("#e08020")));
  b.register("tesuri", b.box("tesuri", [0.1, 1.0, 4.0], [-2.4, 0.5, 8], b.mat("#a0a8a8")));
  b.register("kane", b.box("kane", [0.4, 0.5, 0.4], [2.2, 1.6, 9.5], b.mat("#b08830")));
  b.sign("tj-s", ["デッキ", "夜間は　単独行動禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("tj", [0, 2.4, 3.5999999999999996], "#b0d0e0", 0.09, 6, true);
  b.lamp("tj", [0, 2.4, 8.399999999999999], "#b0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jousya", [1.4, 0, 9.4], { ...fig, cloth: "#403c38", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jousya2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
