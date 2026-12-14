import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 町内会の七夕飾りの広場（x=-3.5〜3.5, z=0〜12）。笹 sasa, 筆ペン fude, テーブル table, 提灯 chouchin, 出口の通り exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a50");
  const wall = b.mat("#5a6a60");
  const ceil = b.mat("#2a3a30");
  b.room("tb", [0, 0, 6.0], 7, 12, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("sasa", b.box("sasa", [0.4, 4.0, 0.4], [0, 2.0, 6], b.mat("#3a6a3a")));
  b.register("fude", b.box("fude", [0.3, 0.03, 0.05], [-2.0, 0.85, 2.5], b.mat("#202020")));
  b.register("table", b.box("table", [1.4, 0.8, 0.8], [-2.0, 0.4, 3], b.mat("#a08860")));
  b.register("chouchin", b.box("chouchin", [0.4, 0.5, 0.4], [2.6, 2.0, 9], b.mat("#d84020")));
  b.sign("tb-s", ["広場", "願いごとを　書いて　吊るしましょう"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#405040", fg: "#f0f8e0" });
  b.lamp("tb", [0, 4.8, 3.5999999999999996], "#e8f0d0", 0.09, 6, true);
  b.lamp("tb", [0, 4.8, 8.399999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 10.5], { ...fig, cloth: "#0a0c0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
