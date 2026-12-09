import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ゴルフ練習場の打席（x=-4〜4, z=0〜12）。ボールかご basket、打席マット mat、ネット net、スコアボード scoreboard、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a4a2a");
  const wall = b.mat("#404a40");
  const ceil = b.mat("#202820");
  b.room("tee", [0, 0, 6.0], 8, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#3a3a3a"), { locked: true, interactive: false });
  b.register("basket", b.cylinder("basket", 0.3, 0.5, [-3, 0.25, 3], b.mat("#c0a030")));
  b.register("mat", b.box("mat", [1.4, 0.05, 1.4], [0, 0.03, 6], b.mat("#20a040")));
  b.register("net", b.box("net", [7.8, 2.6, 0.05], [0, 1.4, 11.9], b.mat("#101010")));
  b.register("scoreboard", b.box("scoreboard", [1.2, 0.6, 0.05], [3.9, 2.0, 8], b.mat("#101810")));
  b.sign("tee", ["打席　７", "残り　０球"], [0.9, 0.4], [-3.95, 2.0, 7], Math.PI / 2, { bg: "#102010", fg: "#80ff80" });
  b.lamp("tee", [0, 2.9, 4], "#fff8e0", 0.3, 9, true);
  b.lamp("tee", [0, 2.9, 9], "#e8f0d0", 0.2, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("golfer", [-3, 0, 10], { ...fig, cloth: "#304030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("caddie", [3, 0, 11], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
