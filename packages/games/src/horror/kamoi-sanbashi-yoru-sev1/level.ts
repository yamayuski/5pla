import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の桟橋（x=-3〜3, z=0〜16）。係留杭 kui, ロープ rope, 浮き ukiwa, 氷室 himuro, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384450");
  const wall = b.mat("#505c68");
  const ceil = b.mat("#1c2228");
  b.room("km", [0, 0, 8.0], 6, 16, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#05070a"), { locked: true, interactive: false });
  b.register("kui", b.box("kui", [0.3, 0.8, 0.3], [-2.6, 0.4, 3], b.mat("#403830")));
  b.register("rope", b.box("rope", [0.2, 0.2, 2.0], [2.4, 0.1, 5], b.mat("#b09860")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.6, 0.6], [-2.5, 0.3, 9], b.mat("#d05020")));
  b.register("himuro", b.box("himuro", [1.4, 1.6, 1.4], [2.2, 0.8, 12], b.mat("#607078")));
  b.sign("km-s", ["桟橋", "係留　十二本"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#243038", fg: "#c8e0f0" });
  b.lamp("km", [0, 3.4, 4.8], "#a0c0d8", 0.09, 6, true);
  b.lamp("km", [0, 3.4, 11.2], "#a0c0d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sanbashi-onna", [1.6, 0, 13.5], { ...fig, cloth: "#141c24", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sanbashi-onna2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
