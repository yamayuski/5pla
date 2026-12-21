import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い映画館の客席とロビー（x=-3〜3, z=0〜12）。スクリーン screen, 座席列 row, 映写窓 eishasou, ポップコーン機 popcorn, ロビー扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3a3a");
  const wall = b.mat("#342626");
  const ceil = b.mat("#120a0a");
  b.room("ei", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("screen", b.box("screen", [4.0, 2.4, 0.1], [0.0, 1.6, 11.8], b.mat("#d0d0d0")));
  b.register("row", b.box("row", [3.0, 0.5, 0.5], [0.0, 0.25, 6.0], b.mat("#802020")));
  b.register("eishasou", b.box("eishasou", [0.4, 0.3, 0.1], [0.0, 2.8, 0.3], b.mat("#101010")));
  b.register("popcorn", b.box("popcorn", [0.6, 1.4, 0.5], [-2.4, 0.7, 2.5], b.mat("#c0a030")));
  b.sign("ei-s", ["客席", "上映中は　お静かに　後ろを　向かないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#120a0a", fg: "#ffd0c0" });
  b.lamp("ei", [0, 3.1999999999999997, 3.5999999999999996], "#ffd0c0", 0.09, 6, true);
  b.lamp("ei", [0, 3.1999999999999997, 8.399999999999999], "#ffd0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ei-hito", [0.0, 0, 10.2], { ...fig, cloth: "#050202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ei-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
