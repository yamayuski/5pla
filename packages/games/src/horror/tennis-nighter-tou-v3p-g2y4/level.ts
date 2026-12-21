import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の市営テニスコート（x=-3〜3, z=0〜16）。ネット net, ボール籠 kago, 照明盤 shoumei, ベンチ bench, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#305040");
  const wall = b.mat("#406050");
  const ceil = b.mat("#101820");
  b.room("tn", [0, 0, 8.0], 6, 16, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#02040a"), { locked: true, interactive: false });
  b.register("net", b.box("net", [5.0, 0.9, 0.05], [0, 0.45, 8], b.mat("#e8e8e8")));
  b.register("kago", b.box("kago", [0.5, 0.6, 0.5], [-2.4, 0.3, 3], b.mat("#d0c040")));
  b.register("shoumei", b.box("shoumei", [0.4, 0.6, 0.2], [2.6, 1.2, 2], b.mat("#707078")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.4], [2.4, 0.25, 11], b.mat("#605040")));
  b.sign("tn-s", ["コート", "ナイター　消灯まで　あと　五分"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#203830", fg: "#f0fff0" });
  b.lamp("tn", [0, 4.8, 4.8], "#f0f8ff", 0.09, 6, true);
  b.lamp("tn", [0, 4.8, 11.2], "#f0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tn-hito", [0.0, 0, 13.5], { ...fig, cloth: "#080c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tn-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
