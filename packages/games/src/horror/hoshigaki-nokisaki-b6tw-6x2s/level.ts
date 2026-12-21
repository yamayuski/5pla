import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山里の古民家の土間と軒先（x=-3〜3, z=0〜12）。干し柿の簾 kaki, 縄 nawa, 囲炉裏 irori, 縁側の戸 engawa, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a4a28");
  const wall = b.mat("#7a5a34");
  const ceil = b.mat("#241808");
  b.room("hs", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("kaki", b.box("kaki", [1.6, 0.6, 0.1], [-2.0, 2.0, 3], b.mat("#d87020")));
  b.register("nawa", b.box("nawa", [0.1, 1.2, 0.1], [2.5, 1.8, 5], b.mat("#a08850")));
  b.register("irori", b.box("irori", [1.0, 0.2, 1.0], [-1.6, 0.1, 7.5], b.mat("#302418")));
  b.register("engawa", b.box("engawa", [0.9, 2.0, 0.1], [2.9, 1.0, 9.5], b.mat("#705030")));
  b.sign("hs-s", ["土間", "干し柿　百二十個"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3c2810", fg: "#ffe0b0" });
  b.lamp("hs", [0, 2.8, 3.5999999999999996], "#ffa850", 0.09, 6, true);
  b.lamp("hs", [0, 2.8, 8.399999999999999], "#ffa850", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hoshi-hito", [1.8, 0, 9.4], { ...fig, cloth: "#140c04", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hoshi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
