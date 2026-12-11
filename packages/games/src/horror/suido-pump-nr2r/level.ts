import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 水道局の地下ポンプ場（x=-3〜3, z=0〜12）。水位計 suii, 配水弁 ben3, ポンプ pump4, 巡視簿 junshi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586068");
  const wall = b.mat("#788088");
  const ceil = b.mat("#3c444c");
  b.room("sp", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14181c"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.4, 1.0, 0.3], [-2.6, 1.2, 3], b.mat("#d0d0c0")));
  b.register("ben3", b.box("ben3", [0.6, 0.6, 0.6], [2.4, 0.3, 5], b.mat("#2060a0")));
  b.register("pump4", b.box("pump4", [1.6, 1.4, 1.4], [-2.0, 0.7, 7.5], b.mat("#608060")));
  b.register("junshi", b.box("junshi", [0.4, 0.04, 0.3], [2.5, 0.95, 9], b.mat("#e0d8c0")));
  b.sign("sp-s", ["ポンプ場", "地下水路　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#d0a020", fg: "#202020" });
  b.lamp("sp", [0, 3.1999999999999997, 3.5999999999999996], "#c0d8e8", 0.09, 6, true);
  b.lamp("sp", [0, 3.1999999999999997, 8.399999999999999], "#c0d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyo5", [1.4, 0, 10.4], { ...fig, cloth: "#d0b020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyo6", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
