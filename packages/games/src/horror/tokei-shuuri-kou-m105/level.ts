import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 時計修理工房の作業場（x=-3〜3, z=0〜10）。壁の時計 kabe, 作業台 sagyoudai、預かり帳 azukari、鳩時計 hato、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58442c");
  const wall = b.mat("#78603c");
  const ceil = b.mat("#44301c");
  b.room("tki", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#180e04"), { locked: true, interactive: false });
  b.register("kabe", b.box("kabe", [2.4, 1.4, 0.1], [0, 1.5, 9.8], b.mat("#705030")));
  b.register("sagyoudai", b.box("sagyoudai", [1.6, 0.9, 0.8], [-2.0, 0.45, 3.5], b.mat("#907050")));
  b.register("azukari", b.box("azukari", [0.5, 0.04, 0.4], [2.0, 0.95, 3], b.mat("#e8e0c8")));
  b.register("hato", b.box("hato", [0.6, 0.8, 0.4], [2.4, 1.4, 6.5], b.mat("#805020")));
  b.sign("tki-s", ["工房", "時計　修理承ります"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#a07030", fg: "#ffffff" });
  b.lamp("tki", [0, 2.5999999999999996, 3.0], "#f0d890", 0.09, 6, true);
  b.lamp("tki", [0, 2.5999999999999996, 7.0], "#f0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokunin", [-1.8, 0, 8.6], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokunin2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
