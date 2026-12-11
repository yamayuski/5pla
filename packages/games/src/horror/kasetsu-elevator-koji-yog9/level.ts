import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建設中ビルの仮設エレベーター（x=-3〜3, z=0〜12）。昇降ボタン botan、作業日報 nippo、足場の板 ashiba、ヘルメット掛け helmet、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a90");
  const wall = b.mat("#a8a8b0");
  const ceil = b.mat("#585860");
  b.room("ke", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#141418"), { locked: true, interactive: false });
  b.register("botan", b.box("botan", [0.3, 0.5, 0.1], [-2.7, 1.2, 3], b.mat("#c03020")));
  b.register("nippo", b.box("nippo", [0.4, 0.05, 0.3], [2.4, 0.95, 4.5], b.mat("#e8e0c8")));
  b.register("ashiba", b.box("ashiba", [1.4, 0.1, 2.0], [-1.5, 0.05, 7.5], b.mat("#9a8a60")));
  b.register("helmet", b.box("helmet", [0.4, 0.3, 0.3], [2.6, 1.6, 9], b.mat("#e0c020")));
  b.sign("ke-s", ["工事中", "立入禁止　十三階まで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#e0b020", fg: "#202020" });
  b.lamp("ke", [0, 2.8, 3.5999999999999996], "#ffe8b0", 0.09, 6, true);
  b.lamp("ke", [0, 2.8, 8.399999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin", [1.8, 0, 10.0], { ...fig, cloth: "#c0a020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
