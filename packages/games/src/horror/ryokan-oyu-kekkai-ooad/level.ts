import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旅館の布団部屋（x=-2.5〜2.5, z=0〜10）。布団の山 futonyama、客室札 kyakushitsu、シーツのかご sheets、ベル bell5、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a4838");
  const wall = b.mat("#7a6850");
  const ceil = b.mat("#483828");
  b.room("ro", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1408"), { locked: true, interactive: false });
  b.register("futonyama", b.box("futonyama", [2.0, 1.4, 1.0], [-1.4, 0.7, 5], b.mat("#c8c0a8")));
  b.register("kyakushitsu", b.box("kyakushitsu", [0.8, 0.5, 0.05], [2.45, 1.7, 4], b.mat("#785830")));
  b.register("sheets", b.box("sheets", [0.8, 0.5, 0.6], [1.8, 0.25, 6.5], b.mat("#f0f0e8")));
  b.register("bell5", b.cylinder("bell5", 0.1, 0.1, [0, 1.0, 9.5], b.mat("#c8a030")));
  b.sign("ro-s", ["布団部屋", "本日　満室"], [0.8, 0.4], [0, 2.1, 9.9], Math.PI, { bg: "#f0e8d0", fg: "#503820" });
  b.lamp("ro", [0, 2.2, 3], "#d8b878", 0.1, 5, true);
  b.lamp("ro", [0, 2.2, 7], "#d0b070", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nakai", [1.7, 0, 8.4], { ...fig, cloth: "#483828", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nakai2", [0, 0, 9.2], { ...fig, cloth: "#0c0804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
