import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山中の鉄塔と巡視路（x=-3〜3, z=0〜13）。鉄塔の脚 ashi, 巡視小屋 koya, ヘルメットの列 helmet, 標識 hyoshiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a3a");
  const wall = b.mat("#546854");
  const ceil = b.mat("#243024");
  b.room("tt", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a06"), { locked: true, interactive: false });
  b.register("ashi", b.box("ashi", [0.8, 3.0, 0.8], [-2.0, 1.5, 5], b.mat("#8a9098")));
  b.register("koya", b.box("koya", [1.0, 1.2, 1.0], [2.4, 0.6, 4], b.mat("#6a5a40")));
  b.register("helmet", b.box("helmet", [1.2, 0.25, 0.3], [2.0, 0.12, 8.5], b.mat("#f0f0f0")));
  b.register("hyoshiki", b.box("hyoshiki", [0.1, 1.2, 0.1], [-2.5, 0.6, 9], b.mat("#c8a020")));
  b.sign("tt-s", ["巡視路", "送電線巡視　登山道"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#c8a020", fg: "#202020" });
  b.lamp("tt", [0, 3.4, 3.9], "#d0f0d0", 0.09, 6, true);
  b.lamp("tt", [0, 3.4, 9.1], "#d0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin", [1.6, 0, 10.6], { ...fig, cloth: "#d0d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
