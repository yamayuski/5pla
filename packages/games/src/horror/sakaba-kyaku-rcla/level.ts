import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 路地裏の立ち飲みバー（x=-2〜2, z=0〜9）。カウンター bar、ボトル棚 bottle、グラス glass、ツケ帳 tsuke、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3028");
  const wall = b.mat("#6a4a3c");
  const ceil = b.mat("#2c1a14");
  b.room("sk2", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0806"), { locked: true, interactive: false });
  b.register("bar", b.box("bar", [3.0, 1.0, 0.6], [0, 0.5, 3.5], b.mat("#603820")));
  b.register("bottle", b.box("bottle", [2.0, 1.6, 0.3], [0, 1.0, 0.4], b.mat("#304838")));
  b.register("glass", b.box("glass", [0.2, 0.25, 0.2], [0.8, 1.1, 3.5], b.mat("#c0d0d0")));
  b.register("tsuke", b.box("tsuke", [0.4, 0.05, 0.3], [-1.4, 1.05, 3.5], b.mat("#e0d0b0")));
  b.sign("sk2-s", ["閉店", "営業は　零時まで"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#c04040", fg: "#ffffff" });
  b.lamp("sk2", [0, 2.4, 2.6999999999999997], "#ffb060", 0.09, 6, true);
  b.lamp("sk2", [0, 2.4, 6.3], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku7", [1.4, 0, 6.2], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku8", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
