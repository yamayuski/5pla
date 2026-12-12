import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 羊舎（x=-3〜3, z=0〜12）。柵 saku, 干し草 hoshikusa, 鈴 suzu3, 毛刈り台 kegari, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706850");
  const wall = b.mat("#908868");
  const ceil = b.mat("#383020");
  b.room("hj", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a06"), { locked: true, interactive: false });
  b.register("saku", b.box("saku", [2.0, 0.9, 0.1], [-1.8, 0.45, 3.5], b.mat("#907850")));
  b.register("hoshikusa", b.box("hoshikusa", [1.2, 0.9, 1.0], [2.2, 0.45, 5], b.mat("#c8b060")));
  b.register("suzu3", b.box("suzu3", [0.2, 0.2, 0.2], [-2.7, 1.3, 8], b.mat("#c8a040")));
  b.register("kegari", b.box("kegari", [0.9, 0.5, 0.9], [2.3, 0.25, 9], b.mat("#706050")));
  b.sign("hj-s", ["羊舎", "頭数確認　夜間"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#807040", fg: "#ffffff" });
  b.lamp("hj", [0, 2.8, 3.5999999999999996], "#fff0c0", 0.09, 6, true);
  b.lamp("hj", [0, 2.8, 8.399999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hitsuji-h", [1.5, 0, 9.8], { ...fig, cloth: "#e0d8c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hitsuji-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
