import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市民プールの更衣室（x=-3〜3, z=0〜10）。ロッカー locker、ベンチ bench2、シャワー shower、プールへの窓 pane、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#506878");
  const wall = b.mat("#a8c0c8");
  const ceil = b.mat("#c0d0d4");
  b.room("pl", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#406070"), { locked: true, interactive: false });
  b.register("locker", b.box("locker", [0.6, 1.8, 1.8], [-2.6, 0.9, 3], b.mat("#6088a0")));
  b.register("bench2", b.box("bench2", [1.6, 0.4, 0.4], [0, 0.2, 5], b.mat("#a07850")));
  b.register("shower", b.box("shower", [0.8, 2.0, 0.8], [2.5, 1.0, 7], b.mat("#8098a0")));
  b.register("pane", b.box("pane", [1.6, 1.0, 0.05], [0, 1.5, 9.9], b.mat("#80b0c8")));
  b.sign("pool-s", ["遊泳禁止", "水深　一・二ｍ"], [0.8, 0.4], [-2.95, 2.0, 7], Math.PI / 2, { bg: "#082030", fg: "#a0e8ff" });
  b.lamp("pl", [0, 2.5, 3.5], "#d8f0ff", 0.25, 7, true);
  b.lamp("pl", [0, 2.5, 7.5], "#c8e8f8", 0.2, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("swimmer", [-2.6, 0, 6], { ...fig, cloth: "#305068", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("lane", [0, 0, 9.4], { ...fig, cloth: "#203848", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
