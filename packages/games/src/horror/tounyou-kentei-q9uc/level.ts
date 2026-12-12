import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院の検査室（x=-3〜3, z=0〜11）。測定器 sokutei, 採血椅子 saiketsu, 試験管ラック rack, 冷蔵庫 reizo3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0d0");
  const wall = b.mat("#e8f0f0");
  const ceil = b.mat("#a8b0b0");
  b.room("tk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c1c"), { locked: true, interactive: false });
  b.register("sokutei", b.box("sokutei", [0.4, 0.3, 0.3], [-2.4, 0.95, 4], b.mat("#e0e0e0")));
  b.register("saiketsu", b.box("saiketsu", [0.8, 0.9, 0.8], [2.2, 0.45, 4], b.mat("#6a8a9a")));
  b.register("rack", b.box("rack", [0.8, 0.5, 0.3], [2.5, 1.0, 7.5], b.mat("#b8c0c8")));
  b.register("reizo3", b.box("reizo3", [0.8, 1.6, 0.7], [-2.4, 0.8, 8.5], b.mat("#d8e0e0")));
  b.sign("tk-s", ["検査室", "夜間検査　要予約"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a8a8a", fg: "#ffffff" });
  b.lamp("tk", [0, 2.5999999999999996, 3.3], "#f0ffff", 0.09, 6, true);
  b.lamp("tk", [0, 2.5999999999999996, 7.699999999999999], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja5", [1.6, 0, 9.2], { ...fig, cloth: "#c0c8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja6", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
