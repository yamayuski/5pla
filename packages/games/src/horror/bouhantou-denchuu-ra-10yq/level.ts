import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の電柱横の物置（x=-3〜3, z=0〜12）。脚立 kyatatsu, 予備の球 tama, 町内地図 chizu, 回覧板 kairan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505658");
  const wall = b.mat("#606668");
  const ceil = b.mat("#202426");
  b.room("bd", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060808"), { locked: true, interactive: false });
  b.register("kyatatsu", b.box("kyatatsu", [0.6, 1.8, 0.5], [-2.5, 0.9, 3], b.mat("#a0a0a0")));
  b.register("tama", b.box("tama", [0.3, 0.3, 0.3], [2.5, 0.9, 5], b.mat("#f0f0e0")));
  b.register("chizu", b.box("chizu", [0.7, 0.5, 0.04], [-2.9, 1.5, 7.5], b.mat("#d8d0b8")));
  b.register("kairan", b.box("kairan", [0.3, 0.04, 0.4], [2.4, 0.95, 9.5], b.mat("#c0a060")));
  b.sign("bd-s", ["物置", "防犯灯　今月の担当"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3438", fg: "#f0fcff" });
  b.lamp("bd", [0, 2.4, 3.5999999999999996], "#d8e8f0", 0.09, 6, true);
  b.lamp("bd", [0, 2.4, 8.399999999999999], "#d8e8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bou-kage", [1.6, 0, 9.6], { ...fig, cloth: "#0c1014", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bou-kage2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
