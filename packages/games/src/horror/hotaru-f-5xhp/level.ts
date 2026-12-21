import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の川沿いの散策路と木橋（x=-3〜3, z=0〜13）。観察の看板 kanban, 木橋 hashi, 虫かご kago, 川岸の石 ishi, 駐車場への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a44");
  const wall = b.mat("#26342e");
  const ceil = b.mat("#060c0a");
  b.room("ht", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000201"), { locked: true, interactive: false });
  b.register("kanban", b.box("kanban", [0.8, 1.0, 0.1], [-2.4, 1.3, 3.0], b.mat("#6a6a50")));
  b.register("hashi", b.box("hashi", [1.4, 0.2, 3.0], [0, 0.1, 7.0], b.mat("#6a5a40")));
  b.register("kago", b.box("kago", [0.3, 0.4, 0.3], [2.2, 0.2, 5.0], b.mat("#a0a070")));
  b.register("ishi", b.box("ishi", [0.8, 0.5, 0.8], [-2.2, 0.25, 10.0], b.mat("#606058")));
  b.sign("ht-s", ["散策路", "蛍を　見るだけに　しましょう　捕らないで"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#060c0a", fg: "#c8ffc8" });
  b.lamp("ht", [0, 3.1999999999999997, 3.9], "#c8ffc8", 0.09, 6, true);
  b.lamp("ht", [0, 3.1999999999999997, 9.1], "#c8ffc8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ht-hito", [0.0, 0, 11.6], { ...fig, cloth: "#010302", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ht-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
