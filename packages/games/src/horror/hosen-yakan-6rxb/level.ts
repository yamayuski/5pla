import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 線路脇の保線詰所（x=-3〜3, z=0〜12）。レール rail, 工具台 kogudai, 信号 shingo, 作業灯 sagyoto, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505458");
  const wall = b.mat("#707478");
  const ceil = b.mat("#303438");
  b.room("hs", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c10"), { locked: true, interactive: false });
  b.register("rail", b.box("rail", [0.2, 0.2, 5.0], [-1.0, 0.1, 5], b.mat("#6a6a70")));
  b.register("kogudai", b.box("kogudai", [0.8, 0.8, 0.6], [2.4, 0.4, 4], b.mat("#a06020")));
  b.register("shingo", b.box("shingo", [0.3, 2.0, 0.3], [2.6, 1.0, 9], b.mat("#303030")));
  b.register("sagyoto", b.box("sagyoto", [0.4, 1.6, 0.4], [-2.5, 0.8, 8], b.mat("#c0a040")));
  b.sign("hs-s", ["詰所", "終電後　作業中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a08020", fg: "#201800" });
  b.lamp("hs", [0, 2.8, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("hs", [0, 2.8, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hosenin", [-1.0, 0, 9.4], { ...fig, cloth: "#282c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hosenin2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
