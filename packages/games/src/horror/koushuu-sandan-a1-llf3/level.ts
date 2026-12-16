import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競輪場の待機室とバンク入口（x=-3〜3, z=0〜12）。ロッカー rocker, 自転車ラック rack, 周回表示板 shukai, 計測機 keisoku, バンク入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#8a8a88");
  const ceil = b.mat("#3a3a38");
  b.room("ks", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("rocker", b.box("rocker", [0.5, 1.8, 2.0], [-2.7, 0.9, 3], b.mat("#506070")));
  b.register("rack", b.box("rack", [1.6, 1.0, 0.5], [2.2, 0.5, 5], b.mat("#404040")));
  b.register("shukai", b.box("shukai", [1.0, 0.6, 0.1], [-2.0, 2.0, 8], b.mat("#202020")));
  b.register("keisoku", b.box("keisoku", [0.6, 0.8, 0.5], [2.2, 0.4, 10], b.mat("#707070")));
  b.sign("ks-s", ["待機室", "出走十分前　選手は　バンクへ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304050", fg: "#e0f0ff" });
  b.lamp("ks", [0, 2.8, 3.5999999999999996], "#e8f0d0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 8.399999999999999], "#e8f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 10.6], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
