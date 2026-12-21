import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 新幹線の車内通路（x=-1.5〜1.5, z=0〜14）。座席 seat、網棚 rack、車内表示 display、車掌室 conductor、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a52");
  const wall = b.mat("#c8c8c0");
  const ceil = b.mat("#d8d8d0");
  b.room("car", [0, 0, 7.0], 3, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#506070"), { locked: true, interactive: false });
  b.register("seat", b.box("seat", [0.5, 0.9, 1.0], [-1.0, 0.45, 4], b.mat("#304878")));
  b.register("rack", b.box("rack", [0.4, 0.2, 2.0], [1.3, 1.9, 6], b.mat("#a0a098")));
  b.register("display", b.box("display", [1.0, 0.25, 0.05], [0, 2.1, 9.5], b.mat("#101010")));
  b.register("conductor", b.box("conductor", [0.9, 1.8, 0.1], [0, 0.9, 13.5], b.mat("#707880")));
  b.sign("car", ["１６", "号車"], [0.6, 0.4], [0, 2.1, 1.0], Math.PI, { bg: "#101820", fg: "#80e0ff" });
  b.lamp("car", [0, 2.3, 4], "#f0f8ff", 0.25, 8, true);
  b.lamp("car", [0, 2.3, 10], "#e0f0ff", 0.22, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("passenger", [-1.0, 0, 8], { ...fig, cloth: "#303848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("attendant", [0, 0, 13.0], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
