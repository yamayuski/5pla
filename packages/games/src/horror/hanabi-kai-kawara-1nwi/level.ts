import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 花火大会後の河原（x=-4〜4, z=0〜14）。ゴミ袋 gomi、空き缶の山 akikan、シート shito、打ち上げ筒 tsutsu、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#403c34");
  const wall = b.mat("#5c5648");
  const ceil = b.mat("#2a2820");
  b.room("hk", [0, 0, 7.0], 8, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("gomi", b.box("gomi", [0.8, 0.8, 0.8], [-3.0, 0.4, 3], b.mat("#303030")));
  b.register("akikan", b.box("akikan", [0.8, 0.4, 0.8], [3.0, 0.2, 5], b.mat("#a0a0a0")));
  b.register("shito", b.box("shito", [1.6, 0.05, 1.6], [-2.5, 0.03, 7], b.mat("#2060a0")));
  b.register("tsutsu", b.box("tsutsu", [0.5, 0.8, 0.5], [2.8, 0.4, 10], b.mat("#a02020")));
  b.sign("hk-s", ["河原", "ゴミは　お持ち帰りください"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2a6040", fg: "#ffffff" });
  b.lamp("hk", [0, 3.8, 4.2], "#ffd890", 0.09, 6, true);
  b.lamp("hk", [0, 3.8, 9.799999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yukata", [0.0, 0, 11.4], { ...fig, cloth: "#802050", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yukata2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
