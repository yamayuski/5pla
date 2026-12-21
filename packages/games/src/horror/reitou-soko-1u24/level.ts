import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 冷凍倉庫の前室（x=-2.5〜2.5, z=0〜11）。棚卸し表 tanaoroshi, 温度計 ondo, 霜取りスイッチ shimo, 冷凍扉 reito-door, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9ab0bc");
  const wall = b.mat("#c0d4e0");
  const ceil = b.mat("#a8bcc8");
  b.room("rs", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#486068"), { locked: true, interactive: false });
  b.register("tanaoroshi", b.box("tanaoroshi", [0.5, 0.7, 0.05], [-2.45, 1.5, 3.5], b.mat("#f0f0f0")));
  b.register("ondo", b.box("ondo", [0.3, 0.2, 0.1], [2.4, 1.6, 5], b.mat("#d82020")));
  b.register("shimo", b.box("shimo", [0.2, 0.3, 0.1], [-2.4, 1.2, 7], b.mat("#e0a020")));
  b.register("reito-door", b.box("reito-door", [2.0, 2.2, 0.2], [0, 1.1, 10.8], b.mat("#e8eef0")));
  b.sign("rs-s", ["-20℃", "長時間の入庫禁止"], [0.8, 0.4], [0, 2.2, 10.7], Math.PI, { bg: "#1048a0", fg: "#ffffff" });
  b.lamp("rs", [0, 2.4, 4], "#d8f0ff", 0.14, 6, true);
  b.lamp("rs", [0, 2.4, 8], "#d0e8f8", 0.12, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kori", [1.6, 0, 8.5], { ...fig, cloth: "#a8c0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kori2", [0, 0, 9.8], { ...fig, cloth: "#d0e0e8", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
