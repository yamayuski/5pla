import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の中学校の校庭の朝礼台（x=-3〜3, z=0〜12）。朝礼台 chourei, 校旗の柱 hashira2, 体育倉庫 souko2, 水道 suidou2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5040");
  const wall = b.mat("#6a7058");
  const ceil = b.mat("#2a3028");
  b.room("sk", [0, 0, 6.0], 8, 12, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("chourei", b.box("chourei", [1.6, 0.8, 1.2], [0.0, 0.4, 5], b.mat("#8a8a80")));
  b.register("hashira2", b.box("hashira2", [0.2, 5.0, 0.2], [-3.0, 2.5, 4], b.mat("#8a8a8a")));
  b.register("souko2", b.box("souko2", [1.4, 1.8, 1.2], [3.0, 0.9, 8], b.mat("#6a6a5a")));
  b.register("suidou2", b.box("suidou2", [1.4, 0.8, 0.4], [-3.0, 0.4, 8], b.mat("#9aa0a0")));
  b.sign("sk-s", ["校庭", "全校集会　朝八時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a7a5a", fg: "#ffffff" });
  b.lamp("sk", [0, 5.8, 3.5999999999999996], "#b0c0d0", 0.09, 6, true);
  b.lamp("sk", [0, 5.8, 8.399999999999999], "#b0c0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kouchou", [0, 0, 10.2], { ...fig, cloth: "#2a2a2a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kouchou2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
