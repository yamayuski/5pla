import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間の歯科クリニック（x=-2〜2, z=0〜10）。診療台 chair, ライト light, 器具トレイ tray, レントゲン写真 xray, 待合室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8e0e0");
  const wall = b.mat("#a8b0b0");
  const ceil = b.mat("#e8f0f0");
  b.room("cm", [0, 0, 5.0], 4, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020303"), { locked: true, interactive: false });
  b.register("chair", b.box("chair", [0.8, 0.9, 1.8], [-0.6, 0.45, 3], b.mat("#4090a0")));
  b.register("light", b.box("light", [0.5, 0.3, 0.5], [-0.6, 2.1, 3], b.mat("#e0e0e0")));
  b.register("tray", b.box("tray", [0.6, 0.9, 0.4], [1.5, 0.45, 5], b.mat("#c0c8c8")));
  b.register("xray", b.box("xray", [0.6, 0.8, 0.05], [1.95, 1.5, 7], b.mat("#102030")));
  b.sign("cm-s", ["診療室", "夜間診療　受付　二十一時　まで"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#208090", fg: "#f0ffff" });
  b.lamp("cm", [0, 2.5, 3.0], "#f0ffff", 0.09, 6, true);
  b.lamp("cm", [0, 2.5, 7.0], "#f0ffff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("cm-hito", [0.0, 0, 8.6], { ...fig, cloth: "#0a1010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("cm-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
