import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 操車場の信号所の詰所（x=-3〜3, z=0〜12）。連結表 renketsu, 転轍機レバー lever, 信号盤 shingou, 手旗 tebata, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404648");
  const wall = b.mat("#585e60");
  const ceil = b.mat("#202426");
  b.room("sr", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080a"), { locked: true, interactive: false });
  b.register("renketsu", b.box("renketsu", [0.4, 0.05, 0.3], [-2.5, 0.95, 3], b.mat("#d8d0b0")));
  b.register("lever", b.box("lever", [0.2, 1.2, 0.2], [2.6, 0.6, 4.5], b.mat("#c03030")));
  b.register("shingou", b.box("shingou", [1.0, 0.8, 0.1], [-2.8, 1.5, 7], b.mat("#202830")));
  b.register("tebata", b.box("tebata", [0.1, 0.9, 0.1], [2.7, 0.45, 9], b.mat("#d04030")));
  b.sign("sr-s", ["信号所", "本日の連結　二十両"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3438", fg: "#f0f0d8" });
  b.lamp("sr", [0, 2.6999999999999997, 3.5999999999999996], "#e0d090", 0.09, 6, true);
  b.lamp("sr", [0, 2.6999999999999997, 8.399999999999999], "#e0d090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sousa-sagyo", [-1.6, 0, 9.4], { ...fig, cloth: "#202830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sousa-sagyo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
