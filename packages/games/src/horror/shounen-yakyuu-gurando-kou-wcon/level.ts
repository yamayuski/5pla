import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のグラウンド（x=-4〜4, z=0〜16）。バット bat2、ベンチ benchG、ナイター照明 naita、ボールかご ballkago、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a2a");
  const wall = b.mat("#3c4c3c");
  const ceil = b.mat("#1a281a");
  b.room("gk", [0, 0, 8.0], 8, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#05080a"), { locked: true, interactive: false });
  b.register("bat2", b.box("bat2", [0.1, 1.0, 0.1], [-3.0, 0.5, 3], b.mat("#a07040")));
  b.register("benchG", b.box("benchG", [1.6, 0.5, 0.5], [3.0, 0.25, 5], b.mat("#406048")));
  b.register("naita", b.box("naita", [0.3, 4.0, 0.3], [-3.4, 2.0, 9], b.mat("#808880")));
  b.register("ballkago", b.box("ballkago", [0.7, 0.6, 0.7], [3.0, 0.3, 11], b.mat("#c0b080")));
  b.sign("gk-s", ["グラウンド", "夜間使用　禁止"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#306030", fg: "#ffffff" });
  b.lamp("gk", [0, 4.8, 4.8], "#f0f0c0", 0.09, 6, true);
  b.lamp("gk", [0, 4.8, 11.2], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yakyuubu", [0.0, 0, 13.0], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yakyuubu2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
