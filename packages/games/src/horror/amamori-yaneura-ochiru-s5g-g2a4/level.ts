import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 梅雨の古民家の二階の和室（x=-3〜3, z=0〜10）。バケツ baketsu, 天井のしみ shimi, 畳 tatami, 障子 shouji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706048");
  const wall = b.mat("#8a7a5a");
  const ceil = b.mat("#403828");
  b.room("am", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("baketsu", b.box("baketsu", [0.4, 0.4, 0.4], [-1.0, 0.2, 4], b.mat("#506080")));
  b.register("shimi", b.box("shimi", [1.2, 0.05, 1.2], [-1.0, 2.55, 4], b.mat("#605038")));
  b.register("tatami", b.box("tatami", [2.0, 0.05, 2.0], [1.5, 0.03, 6], b.mat("#a09858")));
  b.register("shouji", b.box("shouji", [0.1, 2.0, 1.4], [2.9, 1.0, 3], b.mat("#e8e0c8")));
  b.sign("am-s", ["二階の和室", "梅雨　十日目"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#403828", fg: "#e8d8a0" });
  b.lamp("am", [0, 2.4, 3.0], "#d0c090", 0.09, 6, true);
  b.lamp("am", [0, 2.4, 7.0], "#d0c090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("am-hito", [1.8, 0, 8.4], { ...fig, cloth: "#100c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("am-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
