import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 養蜂場（x=-6〜6, z=0〜15）。巣箱 hive-1〜3（register）、燻煙器 smoker（register）、作業小屋 hut、出口 exit-door（柵の扉）。
 * 人影 keeper は巣箱の列の奥、swarm は小屋の脇。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6a3a");
  const wall = b.mat("#1a2418");
  const ceil = b.mat("#060a0e");
  b.room("yohojo", [0, 0, 7.5], 12, 15, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 12, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#8a7a3a"), { locked: true, interactive: false });
  b.register("hive-1", b.box("hive-1", [0.8, 0.9, 0.6], [-3.0, 0.45, 5], b.mat("#d8c068")));
  b.register("hive-2", b.box("hive-2", [0.8, 0.9, 0.6], [0.0, 0.45, 8], b.mat("#d8c068")));
  b.register("hive-3", b.box("hive-3", [0.8, 0.9, 0.6], [3.0, 0.45, 11], b.mat("#d8c068")));
  b.register("smoker", b.cylinder("smoker", 0.15, 0.4, [-4.8, 0.2, 3], b.mat("#6a6a6a")));
  b.box("hut", [3, 2.2, 2.4], [4.2, 1.1, 3.5], b.mat("#6a4a2a"));
  b.sign("tag-1", ["一番群"], [0.5, 0.25], [-3.0, 0.5, 4.68], Math.PI, { bg: "#e8e0c8", fg: "#222" });
  b.lamp("yohojo", [-2, 2.5, 5], "#ffd890", 0.25, 8, true);
  b.lamp("yohojo", [2, 2.5, 11], "#ffd080", 0.25, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("keeper", [0, 0, 13.5], { ...fig, cloth: "#e8e8e0", height: 1.1 }, false).rotation.y = Math.PI;
  b.figure("swarm", [4.2, 0, 5.4], { ...fig, cloth: "#2a2410", height: 0.9 }, false).rotation.y = Math.PI;
  return {};
};
