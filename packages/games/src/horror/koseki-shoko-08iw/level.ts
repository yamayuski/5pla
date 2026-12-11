import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市役所の書庫（x=-3〜3, z=0〜12）。書架 shoka, 除籍簿 joseki, 閲覧台 etsuran, 廃棄箱 haiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a6a");
  const wall = b.mat("#9a9a88");
  const ceil = b.mat("#4a4a3c");
  b.room("ks2", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e0e0a"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [0.5, 2.0, 3.0], [-2.7, 1.0, 5], b.mat("#6a5a40")));
  b.register("joseki", b.box("joseki", [0.4, 0.1, 0.3], [2.4, 0.95, 4], b.mat("#7a5a3a")));
  b.register("etsuran", b.box("etsuran", [1.2, 0.8, 0.8], [2.0, 0.4, 8], b.mat("#8a7a60")));
  b.register("haiki", b.box("haiki", [0.8, 0.6, 0.6], [-2.2, 0.3, 9], b.mat("#606050")));
  b.sign("ks2-s", ["書庫", "保存期間満了　廃棄予定"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#5a5a3a", fg: "#ffffff" });
  b.lamp("ks2", [0, 2.5999999999999996, 3.5999999999999996], "#e8e8c0", 0.09, 6, true);
  b.lamp("ks2", [0, 2.5999999999999996, 8.399999999999999], "#e8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jimu", [1.4, 0, 9.4], { ...fig, cloth: "#46463c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jimu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
