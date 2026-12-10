import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古民家の囲炉裏の間（x=-3〜3, z=0〜11）。囲炉裏 irori, 自在鉤 jizai, 炭籠 sumi, 神棚 kamidana, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c2c20");
  const wall = b.mat("#6a5438");
  const ceil = b.mat("#443424");
  b.room("ki", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c140c"), { locked: true, interactive: false });
  b.register("irori", b.box("irori", [1.2, 0.3, 1.2], [0, 0.15, 5], b.mat("#2a2018")));
  b.register("jizai", b.cylinder("jizai", 0.06, 2.0, [0, 1.8, 5], b.mat("#202020")));
  b.register("sumi", b.cylinder("sumi", 0.3, 0.4, [-2.2, 0.2, 4], b.mat("#6a5030")));
  b.register("kamidana", b.box("kamidana", [1.0, 0.5, 0.4], [2.7, 2.0, 8], b.mat("#c8b078")));
  b.sign("ki-s", ["火の用心", "囲炉裏は　消さないこと"], [0.8, 0.4], [0, 2.3, 10.9], Math.PI, { bg: "#583820", fg: "#f0e0b8" });
  b.lamp("ki", [0, 2.6, 5], "#f0a050", 0.16, 6, true);
  b.lamp("ki", [0, 2.6, 9], "#d88840", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("obaa2", [-2.2, 0, 8.5], { ...fig, cloth: "#2c2018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hinoko", [0, 0, 10.0], { ...fig, cloth: "#100804", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
