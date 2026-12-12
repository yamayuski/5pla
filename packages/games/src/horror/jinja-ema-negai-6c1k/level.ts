import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 神社の絵馬掛けの境内（x=-3〜3, z=0〜12）。絵馬掛け ema, 手水舎 chouzuya, 鳥居 torii, 賽銭箱 saisen2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a30");
  const wall = b.mat("#3a4a38");
  const ceil = b.mat("#1a2a20");
  b.room("em", [0, 0, 6.0], 6, 12, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020404"), { locked: true, interactive: false });
  b.register("ema", b.box("ema", [2.0, 1.6, 0.3], [-2.4, 1.2, 4], b.mat("#8a6a40")));
  b.register("chouzuya", b.box("chouzuya", [1.0, 0.9, 1.0], [2.4, 0.45, 5.5], b.mat("#8a8a80")));
  b.register("torii", b.box("torii", [3.0, 3.0, 0.3], [0.0, 1.5, 2.0], b.mat("#c03020")));
  b.register("saisen2", b.box("saisen2", [1.2, 0.8, 0.6], [-2.0, 0.4, 8.5], b.mat("#5a3a20")));
  b.sign("em-s", ["境内", "願い事　受付中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#6a3a2a", fg: "#f0e0c0" });
  b.lamp("em", [0, 5.8, 3.5999999999999996], "#b0d0b0", 0.09, 6, true);
  b.lamp("em", [0, 5.8, 8.399999999999999], "#b0d0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [1.6, 0, 9.8], { ...fig, cloth: "#d0d0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("miko2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
