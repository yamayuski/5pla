import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観光洞窟のガイド小屋（x=-2.5〜2.5, z=0〜10）。入洞者カウンター counter4、ヘルメット棚 helmet2、洞窟地図 chizu2、ガイド笛 fue、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4c4840");
  const wall = b.mat("#6c685c");
  const ceil = b.mat("#343028");
  b.room("gd", [0, 0, 5.0], 5, 10, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100e0a"), { locked: true, interactive: false });
  b.register("counter4", b.box("counter4", [0.4, 0.3, 0.2], [-2.0, 1.2, 3], b.mat("#303030")));
  b.register("helmet2", b.box("helmet2", [1.6, 0.4, 0.3], [2.2, 1.8, 5], b.mat("#e0c020")));
  b.register("chizu2", b.box("chizu2", [1.4, 1.0, 0.05], [0, 1.5, 9.8], b.mat("#d8d0a8")));
  b.register("fue", b.box("fue", [0.2, 0.1, 0.1], [-1.5, 0.95, 6], b.mat("#c0c0c0")));
  b.sign("gd-s", ["ガイド小屋", "洞窟見学　最終入洞　16時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#706040", fg: "#ffffff" });
  b.lamp("gd", [0, 2.1999999999999997, 3.0], "#e0d8b0", 0.09, 6, true);
  b.lamp("gd", [0, 2.1999999999999997, 7.0], "#e0d8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gaido", [1.6, 0, 8.6], { ...fig, cloth: "#505848", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gaido2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
