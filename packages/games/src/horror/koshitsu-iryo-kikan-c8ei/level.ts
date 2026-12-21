import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 病棟の個室（x=-2.5〜2.5, z=0〜12）。人工呼吸器 kokyuki, ベッド bed5, 点滴台 tenteki, 窓のカーテン curtain, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d8");
  const wall = b.mat("#a8b0b0");
  const ceil = b.mat("#c0c8c8");
  b.room("ik", [0, 0, 6.0], 5, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("kokyuki", b.box("kokyuki", [0.7, 1.2, 0.5], [-1.8, 0.6, 4], b.mat("#5a6a6a")));
  b.register("bed5", b.box("bed5", [1.0, 0.6, 2.0], [1.0, 0.3, 6], b.mat("#e8e8e8")));
  b.register("tenteki", b.box("tenteki", [0.2, 1.8, 0.2], [-1.8, 0.9, 7.5], b.mat("#b0b0b0")));
  b.register("curtain", b.box("curtain", [1.6, 2.2, 0.1], [1.0, 1.1, 9.5], b.mat("#a8c0c0")));
  b.sign("ik-s", ["個室", "面会　二十時まで"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#4a7a7a", fg: "#ffffff" });
  b.lamp("ik", [0, 2.5999999999999996, 3.5999999999999996], "#d0f0e0", 0.09, 6, true);
  b.lamp("ik", [0, 2.5999999999999996, 8.399999999999999], "#d0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [1.0, 0, 9.8], { ...fig, cloth: "#e0e0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
