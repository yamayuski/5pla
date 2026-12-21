import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 回転寿司店の客席（x=-4〜4, z=0〜12）。レーン lane、醤油の補充台 shouyu、皿のタワー sara、注文タッチパネル panel3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b0a0");
  const wall = b.mat("#d8d0c0");
  const ceil = b.mat("#807868");
  b.room("kz", [0, 0, 6.0], 8, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2a2620"), { locked: true, interactive: false });
  b.register("lane", b.box("lane", [0.6, 0.9, 6.0], [0, 0.45, 5], b.mat("#c0c0b8")));
  b.register("shouyu", b.box("shouyu", [0.5, 0.6, 0.5], [-3.2, 0.3, 3], b.mat("#704030")));
  b.register("sara", b.box("sara", [0.6, 1.0, 0.6], [3.2, 0.5, 6], b.mat("#e8e8e0")));
  b.register("panel3", b.box("panel3", [0.5, 0.4, 0.1], [2.5, 1.1, 2.5], b.mat("#202830")));
  b.sign("kz-s", ["回転", "本日の　最終皿"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c03020", fg: "#ffffff" });
  b.lamp("kz", [0, 2.5999999999999996, 3.5999999999999996], "#fff8e0", 0.09, 6, true);
  b.lamp("kz", [0, 2.5999999999999996, 8.399999999999999], "#fff8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("itamae3", [0.0, 0, 9.6], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("itamae4", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
