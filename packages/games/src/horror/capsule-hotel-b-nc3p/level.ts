import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** カプセルホテルの通路（x=-2〜2, z=0〜13）。カプセル capsule、ロッカー locker、自販機 vending、案内 guide、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3a40");
  const wall = b.mat("#9a9a98");
  const ceil = b.mat("#8a8a88");
  b.room("cap", [0, 0, 6.5], 4, 13, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#6a4a30"), { locked: true, interactive: false });
  b.register("capsule", b.box("capsule", [1.0, 1.0, 2.0], [-1.4, 1.2, 5], b.mat("#d0d0d8")));
  b.register("locker", b.box("locker", [0.6, 1.6, 0.6], [1.7, 0.8, 7], b.mat("#6a7a8a")));
  b.register("vending", b.box("vending", [0.7, 1.7, 0.5], [1.6, 0.85, 10], b.mat("#d04030")));
  b.register("guide", b.box("guide", [0.9, 0.5, 0.05], [0, 1.9, 12.9], b.mat("#e8e8d8")));
  b.sign("num", ["Ｂ－１３", "空室"], [0.7, 0.35], [-1.95, 1.9, 8], Math.PI / 2, { bg: "#201818", fg: "#ff8060" });
  b.lamp("cap", [0, 2.3, 4], "#ffe8d0", 0.18, 7, true);
  b.lamp("cap", [0, 2.3, 10], "#ffd8c0", 0.15, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("guest", [-1.4, 0, 9], { ...fig, cloth: "#505058", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("curtain", [0, 0, 12.2], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
