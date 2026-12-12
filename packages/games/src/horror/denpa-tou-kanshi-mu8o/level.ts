import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 電波塔の機械室（x=-3〜3, z=0〜12）。無線機 radio2, 配電盤 haiden, 非常階段 kaidan2, 赤色灯 akaro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586068");
  const wall = b.mat("#788088");
  const ceil = b.mat("#2c3238");
  b.room("dp", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a0c"), { locked: true, interactive: false });
  b.register("radio2", b.box("radio2", [0.9, 1.4, 0.5], [-2.5, 0.7, 3.5], b.mat("#404850")));
  b.register("haiden", b.box("haiden", [1.0, 1.8, 0.4], [2.5, 0.9, 5], b.mat("#608070")));
  b.register("kaidan2", b.box("kaidan2", [1.0, 0.2, 1.0], [-2.2, 0.1, 8], b.mat("#505860")));
  b.register("akaro", b.box("akaro", [0.3, 0.3, 0.3], [2.7, 2.4, 9], b.mat("#c02020")));
  b.sign("dp-s", ["電波塔", "保守点検　作業中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c04040", fg: "#ffffff" });
  b.lamp("dp", [0, 2.6999999999999997, 3.5999999999999996], "#ffa0a0", 0.09, 6, true);
  b.lamp("dp", [0, 2.6999999999999997, 8.399999999999999], "#ffa0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hoshu-h", [1.6, 0, 9.8], { ...fig, cloth: "#383c40", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hoshu-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
