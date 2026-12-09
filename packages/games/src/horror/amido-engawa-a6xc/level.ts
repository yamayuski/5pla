import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 田舎の家の縁側（x=-3〜3, z=0〜9）。網戸 screen（register、奥壁の開口）、蚊取り線香 coil（register）、
 * 縁側の座布団、風鈴 chime-bell、出口の襖 exit-door。人影 shadow は庭（網戸の外）、inside は居間側。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a8458");
  const wall = b.mat("#d4c8a8");
  const ceil = b.mat("#6a5a40");
  b.room("veranda", [0, 0, 4.5], 6, 9, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.0], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.0, 0, b.mat("#e0d4b0"), { locked: true, interactive: false });
  b.register("screen", b.box("screen", [2.6, 2.0, 0.06], [0, 1.0, 8.9], b.mat("#8a9a8a"), { collide: false }));
  b.register("coil", b.cylinder("coil", 0.05, 0.3, [-1.5, 0.05, 7], b.mat("#4a5a3a"), { collide: false }));
  b.register("chime-bell", b.cylinder("chime-bell", 0.2, 0.12, [1.5, 2.1, 7], b.mat("#aac8d8"), { collide: false }));
  b.box("cushion", [0.6, 0.08, 0.6], [0, 0.04, 6], b.mat("#8a3a3a"), { collide: false });
  b.sign("calendar", ["八月", "十五日　お盆"], [0.6, 0.5], [-2.95, 1.5, 4], Math.PI / 2, { bg: "#f4f0d8", fg: "#a22" });
  b.sign("lock", ["戸締まりを忘れずに"], [0.9, 0.3], [2.95, 1.6, 4], -Math.PI / 2, { bg: "#f4f0d8", fg: "#222" });
  b.lamp("veranda", [0, 2.3, 4], "#ffe8b0", 0.45, 8, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shadow", [0, 0, 11.5], { ...fig, cloth: "#080808", height: 1.2 }, false).rotation.y = Math.PI;
  b.figure("inside", [0, 0, 1.6], { ...fig, cloth: "#503838", longHair: true }, false);
  return {};
};
