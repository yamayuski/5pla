import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 植物工場の育成室（x=-3〜3, z=0〜14）。育成棚 ikusei、水槽 suiso、制御モニター ctrl、収穫箱 hako2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#e0e8e0");
  const ceil = b.mat("#f0f8f0");
  b.room("sk3", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#808880"), { locked: true, interactive: false });
  b.register("ikusei", b.box("ikusei", [0.8, 2.0, 5.0], [-2.5, 1.0, 7], b.mat("#c8d0c0")));
  b.register("suiso", b.box("suiso", [1.2, 0.7, 1.0], [2.3, 0.35, 5], b.mat("#80a0b0")));
  b.register("ctrl", b.box("ctrl", [0.8, 0.6, 0.15], [2.95, 1.5, 8], b.mat("#101418")));
  b.register("hako2", b.box("hako2", [1.0, 0.5, 0.8], [0, 0.25, 12], b.mat("#d0d0c8")));
  b.sign("sh3-s", ["育成室", "LED点灯中"], [0.8, 0.4], [0, 2.5, 13.9], Math.PI, { bg: "#a020c0", fg: "#ffffff" });
  b.lamp("sk3", [0, 2.8, 4], "#e0c8ff", 0.3, 9, true);
  b.lamp("sk3", [0, 2.8, 10], "#d8c0ff", 0.28, 9, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tantou", [2.0, 0, 9], { ...fig, cloth: "#d8d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("namae", [0, 0, 13.0], { ...fig, cloth: "#98b890", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
