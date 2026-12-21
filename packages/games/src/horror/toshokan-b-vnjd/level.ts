import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 公立図書館のカウンターと書架（x=-2〜2, z=0〜12）。返却ポスト hikyaku, 日付印 hizuke, 書架 shoka, 貸出機 kashidashi, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#7a6a4e");
  const ceil = b.mat("#201a12");
  b.room("tb", [0, 0, 6.0], 4, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("hikyaku", b.box("hikyaku", [0.6, 0.9, 0.5], [-1.5, 0.45, 2.2], b.mat("#4a5a4a")));
  b.register("hizuke", b.box("hizuke", [0.2, 0.2, 0.2], [1.4, 0.95, 4.0], b.mat("#202020")));
  b.register("shoka", b.box("shoka", [0.5, 2.2, 2.4], [-1.7, 1.1, 6.4], b.mat("#6a4a2a")));
  b.register("kashidashi", b.box("kashidashi", [0.6, 1.0, 0.5], [1.6, 0.5, 8.6], b.mat("#8a9090")));
  b.sign("tb-s", ["カウンター", "返却期限を　過ぎた本は　返却ください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#201a12", fg: "#ffe8b8" });
  b.lamp("tb", [0, 2.8, 3.5999999999999996], "#ffe8b8", 0.09, 6, true);
  b.lamp("tb", [0, 2.8, 8.399999999999999], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tb-hito", [0.0, 0, 10.6], { ...fig, cloth: "#050403", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
