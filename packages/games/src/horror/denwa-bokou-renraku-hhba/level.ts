import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 母校の空き教室（x=-3〜3, z=0〜11）。同窓会名簿 doukyuu、名札の机 nafuda、黒板 kokuban2、卒業アルバム album6、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7258");
  const wall = b.mat("#9c9478");
  const ceil = b.mat("#605848");
  b.room("db", [0, 0, 5.5], 6, 11, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242018"), { locked: true, interactive: false });
  b.register("doukyuu", b.box("doukyuu", [0.5, 0.04, 0.4], [0.6, 0.78, 3.5], b.mat("#e8e0c8")));
  b.register("nafuda", b.box("nafuda", [2.0, 0.75, 0.6], [-1.8, 0.4, 5.5], b.mat("#a88a58")));
  b.register("kokuban2", b.box("kokuban2", [3.0, 1.2, 0.05], [0, 1.6, 10.9], b.mat("#203830")));
  b.register("album6", b.box("album6", [0.4, 0.06, 0.3], [2.4, 0.78, 7.5], b.mat("#c04040")));
  b.sign("db-s", ["祝　卒業三十周年", "同窓会　準備中"], [0.9, 0.5], [0, 2.6, 10.9], Math.PI, { bg: "#f0e8d0", fg: "#a04020" });
  b.lamp("db", [0, 2.6, 4], "#e8dcb8", 0.1, 6, true);
  b.lamp("db", [0, 2.6, 8], "#e0d4b0", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("doukyusei", [2.3, 0, 9.0], { ...fig, cloth: "#403830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("doukyusei2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
