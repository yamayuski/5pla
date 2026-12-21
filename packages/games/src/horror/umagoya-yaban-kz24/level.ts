import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 馬小屋（x=-3〜3, z=0〜13）。馬房 bobou, 干し草 hoshikusa, 飼葉桶 kaibaoke, 蹄鉄 teitetsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58503a");
  const wall = b.mat("#706848");
  const ceil = b.mat("#30281a");
  b.room("ug", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("bobou", b.box("bobou", [0.4, 1.4, 3.0], [-2.7, 0.7, 4], b.mat("#6a5030")));
  b.register("hoshikusa", b.box("hoshikusa", [1.2, 0.8, 1.0], [2.0, 0.4, 4.5], b.mat("#c8b060")));
  b.register("kaibaoke", b.box("kaibaoke", [0.8, 0.4, 0.5], [2.3, 0.2, 8], b.mat("#504030")));
  b.register("teitetsu", b.box("teitetsu", [0.3, 0.05, 0.3], [-2.4, 1.2, 9], b.mat("#707070")));
  b.sign("ug-s", ["馬小屋", "出産予定　今夜"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#5a4a30", fg: "#fff0c0" });
  b.lamp("ug", [0, 3.0, 3.9], "#ffe0a0", 0.09, 6, true);
  b.lamp("ug", [0, 3.0, 9.1], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kuroi-uma", [1.7, 0, 10.4], { ...fig, cloth: "#080808", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kuroi-uma2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
