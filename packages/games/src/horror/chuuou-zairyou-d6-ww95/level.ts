import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病院地下の中央材料室（x=-3〜3, z=0〜12）。滅菌器 mekkin, 器具棚 kigu, 器具トレイ tray, 洗浄槽 senjo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c0d0d0");
  const wall = b.mat("#d0e0e0");
  const ceil = b.mat("#7a8a8a");
  b.room("cz", [0, 0, 6.0], 6, 12, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040606"), { locked: true, interactive: false });
  b.register("mekkin", b.box("mekkin", [1.4, 1.8, 1.0], [-2.2, 0.9, 3], b.mat("#a8b4b8")));
  b.register("kigu", b.box("kigu", [2.0, 1.6, 0.5], [2.4, 0.8, 5], b.mat("#c8d0d4")));
  b.register("tray", b.box("tray", [0.8, 0.1, 0.5], [0, 0.9, 7], b.mat("#b0b8bc")));
  b.register("senjo", b.box("senjo", [1.2, 0.9, 0.7], [-2.2, 0.45, 9.5], b.mat("#8a9498")));
  b.sign("cz-s", ["中央材料室", "滅菌済み　器具数　確認　（不足の場合は　上長へ）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#406060", fg: "#e0fff8" });
  b.lamp("cz", [0, 2.4, 3.5999999999999996], "#d8fff4", 0.09, 6, true);
  b.lamp("cz", [0, 2.4, 8.399999999999999], "#d8fff4", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cz-hito", [0.0, 0, 10.8], { ...fig, cloth: "#080a0a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cz-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
