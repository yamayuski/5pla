import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山寺の参道（x=-3〜3, z=0〜18）。石灯籠 tourou, 火種桶 hidane, 参道の石段 ishidan, 地蔵 jizou2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303c30");
  const wall = b.mat("#485848");
  const ceil = b.mat("#182018");
  b.room("it", [0, 0, 9.0], 6, 18, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050805"), { locked: true, interactive: false });
  b.register("tourou", b.box("tourou", [0.6, 1.4, 0.6], [-2.6, 0.7, 4], b.mat("#707870")));
  b.register("hidane", b.box("hidane", [0.5, 0.4, 0.5], [2.6, 0.2, 6], b.mat("#302820")));
  b.register("ishidan", b.box("ishidan", [2.0, 0.3, 1.0], [0, 0.15, 10], b.mat("#606058")));
  b.register("jizou2", b.box("jizou2", [0.5, 1.0, 0.5], [2.7, 0.5, 13], b.mat("#808078")));
  b.sign("it-s", ["参道", "灯籠　三十六基"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#283828", fg: "#f0e8c8" });
  b.lamp("it", [0, 3.8, 5.3999999999999995], "#f0c070", 0.09, 6, true);
  b.lamp("it", [0, 3.8, 12.6], "#f0c070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tourou-bou", [1.6, 0, 15], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tourou-bou2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
