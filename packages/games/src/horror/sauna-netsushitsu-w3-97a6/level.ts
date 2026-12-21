import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 二十四時間サウナの熱気室と脱衣所（x=-3〜3, z=0〜14）。ストーブ stove, 砂時計 sunadokei, 温度計 ondo, ロッカー locker, 脱衣所の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a5a30");
  const wall = b.mat("#9a6a40");
  const ceil = b.mat("#4a2a10");
  b.room("sn", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020100"), { locked: true, interactive: false });
  b.register("stove", b.box("stove", [1.2, 0.9, 1.2], [0, 0.45, 10], b.mat("#505050")));
  b.register("sunadokei", b.box("sunadokei", [0.2, 0.4, 0.2], [-2.7, 1.6, 5], b.mat("#e0d0a0")));
  b.register("ondo", b.box("ondo", [0.3, 0.6, 0.1], [2.8, 1.8, 7], b.mat("#d0c090")));
  b.register("locker", b.box("locker", [0.4, 1.8, 1.2], [-2.7, 0.9, 2], b.mat("#8a8a8a")));
  b.sign("sn-s", ["サウナ", "入室は　十二分まで　（先客　一名様）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#803010", fg: "#fff0d0" });
  b.lamp("sn", [0, 2.8, 4.2], "#ffb060", 0.09, 6, true);
  b.lamp("sn", [0, 2.8, 9.799999999999999], "#ffb060", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sn-hito", [0.0, 0, 12.6], { ...fig, cloth: "#080400", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sn-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
