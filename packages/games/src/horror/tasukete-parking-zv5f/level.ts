import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 立体駐車場の三階（x=-3〜3, z=0〜12）。精算機 seisan、車止め kuruma、案内板 annai、非常電話 denwa8、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707070");
  const wall = b.mat("#909090");
  const ceil = b.mat("#545454");
  b.room("tp", [0, 0, 6.0], 6, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#202020"), { locked: true, interactive: false });
  b.register("seisan", b.box("seisan", [0.6, 1.4, 0.5], [-2.4, 0.7, 3], b.mat("#506878")));
  b.register("kuruma", b.box("kuruma", [1.8, 1.2, 3.6], [2.0, 0.6, 6], b.mat("#a03030")));
  b.register("annai", b.box("annai", [0.8, 0.5, 0.1], [0, 1.6, 2], b.mat("#206040")));
  b.register("denwa8", b.box("denwa8", [0.4, 0.5, 0.3], [-2.7, 1.2, 9], b.mat("#d0a020")));
  b.sign("tp-s", ["P3", "出口は　一階"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2060c0", fg: "#ffffff" });
  b.lamp("tp", [0, 2.1999999999999997, 3.5999999999999996], "#d0e0ff", 0.09, 6, true);
  b.lamp("tp", [0, 2.1999999999999997, 8.399999999999999], "#d0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu", [1.8, 0, 10.2], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
