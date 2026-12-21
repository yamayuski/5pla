import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 調剤薬局の受付（x=-2〜2, z=0〜9）。受付カウンター uketsuke3、薬棚 kusuri、処方箋 shohou、呼び鈴 yobirin、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d0d8d0");
  const wall = b.mat("#f0f4f0");
  const ceil = b.mat("#a8b0a8");
  b.room("ks3", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c322c"), { locked: true, interactive: false });
  b.register("uketsuke3", b.box("uketsuke3", [2.4, 1.0, 0.5], [0, 0.5, 3], b.mat("#b0b8b0")));
  b.register("kusuri", b.box("kusuri", [2.0, 2.0, 0.4], [0, 1.0, 8.7], b.mat("#d0d8d0")));
  b.register("shohou", b.box("shohou", [0.3, 0.03, 0.2], [0.8, 1.05, 3], b.mat("#f8f8e8")));
  b.register("yobirin", b.box("yobirin", [0.2, 0.1, 0.2], [-0.8, 1.05, 3], b.mat("#c0a040")));
  b.sign("ks3-s", ["薬局", "夜間受付　ベルを押してください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#40a060", fg: "#ffffff" });
  b.lamp("ks3", [0, 2.4, 2.6999999999999997], "#f0fff0", 0.09, 6, true);
  b.lamp("ks3", [0, 2.4, 6.3], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanja", [0.4, 0, 6.8], { ...fig, cloth: "#a0a8a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanja2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
