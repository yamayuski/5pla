import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅ビルの廊下と公衆電話コーナー（x=-3〜3, z=0〜12）。公衆電話 denwa, 集金箱 shukin, 電話帳 chou, ベンチ bench4, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788070");
  const wall = b.mat("#98a090");
  const ceil = b.mat("#585e50");
  b.room("fd", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#10120e"), { locked: true, interactive: false });
  b.register("denwa", b.box("denwa", [0.5, 1.4, 0.4], [-2.6, 0.7, 4], b.mat("#306040")));
  b.register("shukin", b.box("shukin", [0.5, 0.4, 0.4], [2.4, 0.2, 3.5], b.mat("#606060")));
  b.register("chou", b.box("chou", [0.5, 0.1, 0.4], [-2.5, 0.95, 8], b.mat("#c8b040")));
  b.register("bench4", b.box("bench4", [1.6, 0.45, 0.5], [2.2, 0.22, 8], b.mat("#8a6a40")));
  b.sign("fd-s", ["駅ビル", "公衆電話　十円硬貨のみ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#306040", fg: "#ffffff" });
  b.lamp("fd", [0, 2.8, 3.5999999999999996], "#d0e8c0", 0.09, 6, true);
  b.lamp("fd", [0, 2.8, 8.399999999999999], "#d0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku5", [1.6, 0, 9.8], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku6", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
