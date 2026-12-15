import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 竹林の筍小屋（x=-3〜3, z=0〜12）。筍の山 takenoko, 鍬 kuwa, 囲炉裏 irori, 竹筒 chikutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7a4a");
  const wall = b.mat("#7a8a58");
  const ceil = b.mat("#2a3a20");
  b.room("tk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020402"), { locked: true, interactive: false });
  b.register("takenoko", b.box("takenoko", [1.2, 0.6, 1.0], [-1.8, 0.3, 3], b.mat("#c0a870")));
  b.register("kuwa", b.box("kuwa", [0.15, 1.4, 0.15], [2.6, 0.7, 5], b.mat("#706048")));
  b.register("irori", b.box("irori", [1.0, 0.2, 1.0], [0, 0.1, 7], b.mat("#403830")));
  b.register("chikutsu", b.box("chikutsu", [0.3, 0.8, 0.3], [-2.6, 0.4, 9], b.mat("#90a060")));
  b.sign("tk-s", ["小屋", "筍　掘り尽くし　禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304020", fg: "#e8ffc0" });
  b.lamp("tk", [0, 2.8, 3.5999999999999996], "#d0f0a0", 0.09, 6, true);
  b.lamp("tk", [0, 2.8, 8.399999999999999], "#d0f0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080a06", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
