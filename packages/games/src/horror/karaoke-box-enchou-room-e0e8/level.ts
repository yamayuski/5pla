import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅裏のカラオケ店の廊下とフロント（x=-3〜3, z=0〜14）。内線電話 naisen, 採点モニター monitor, マイク mic, 伝票 denpyo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a384a");
  const wall = b.mat("#5a465a");
  const ceil = b.mat("#1c1220");
  b.room("kr", [0, 0, 7.0], 6, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06040a"), { locked: true, interactive: false });
  b.register("naisen", b.box("naisen", [0.3, 0.2, 0.3], [-2.5, 1.0, 3.5], b.mat("#c0c0c0")));
  b.register("monitor", b.box("monitor", [0.9, 0.6, 0.1], [2.9, 1.6, 5.5], b.mat("#101830")));
  b.register("mic", b.box("mic", [0.06, 0.2, 0.06], [-2.4, 0.9, 9.5], b.mat("#303030")));
  b.register("denpyo", b.box("denpyo", [0.3, 0.04, 0.2], [2.4, 0.9, 11], b.mat("#e8e0d0")));
  b.sign("kr-s", ["フロント", "本日の来店　満室"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#301c34", fg: "#ffd0f8" });
  b.lamp("kr", [0, 2.4, 4.2], "#ff90e0", 0.09, 6, true);
  b.lamp("kr", [0, 2.4, 9.799999999999999], "#ff90e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("karaoke-hito", [1.7, 0, 11.4], { ...fig, cloth: "#14081a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("karaoke-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
