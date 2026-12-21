import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 消灯後の病棟の廊下（x=-1.5〜1.5, z=0〜14）。ストレッチャー strecha, 点滴台 tenteki, ナースステーション窓 madogu, 消火器 shoka, 非常扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8a84");
  const wall = b.mat("#5a6a64");
  const ceil = b.mat("#0c1210");
  b.room("by", [0, 0, 7.0], 3, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010202"), { locked: true, interactive: false });
  b.register("strecha", b.box("strecha", [0.8, 0.6, 1.8], [-0.7, 0.3, 6.0], b.mat("#c8d0cc")));
  b.register("tenteki", b.box("tenteki", [0.1, 1.8, 0.1], [1.1, 0.9, 3.2], b.mat("#a0a8a8")));
  b.register("madogu", b.box("madogu", [1.4, 0.9, 0.1], [1.45, 1.4, 9.0], b.mat("#203028")));
  b.register("shoka", b.box("shoka", [0.25, 0.6, 0.25], [-1.3, 0.3, 10.5], b.mat("#a02020")));
  b.sign("by-s", ["病棟", "三回目で　目を開けて　ください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#0c1210", fg: "#b0e0d0" });
  b.lamp("by", [0, 2.5999999999999996, 4.2], "#b0e0d0", 0.09, 6, true);
  b.lamp("by", [0, 2.5999999999999996, 9.799999999999999], "#b0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("by-hito", [0.0, 0, 12.4], { ...fig, cloth: "#040605", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("by-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
