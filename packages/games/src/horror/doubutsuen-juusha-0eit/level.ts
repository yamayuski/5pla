import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉園後の動物園の獣舎（x=-3〜3, z=0〜13）。檻 ori, 餌桶 eoke, 飼育日誌 nisshi, 足跡 ashiato, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5a48");
  const wall = b.mat("#5a6a56");
  const ceil = b.mat("#1c241a");
  b.room("dz", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("ori", b.box("ori", [1.6, 1.8, 0.1], [-1.8, 0.9, 3.5], b.mat("#505050")));
  b.register("eoke", b.box("eoke", [0.5, 0.3, 0.4], [2.4, 0.15, 5.5], b.mat("#807040")));
  b.register("nisshi", b.box("nisshi", [0.45, 0.06, 0.32], [-2.5, 0.9, 8.5], b.mat("#d0c8a0")));
  b.register("ashiato", b.box("ashiato", [0.6, 0.02, 0.8], [2.0, 0.02, 10], b.mat("#403020")));
  b.sign("dz-s", ["獣舎", "在舎頭数　七頭"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#2c382a", fg: "#e0f4d8" });
  b.lamp("dz", [0, 3.1999999999999997, 3.9], "#d0e8c0", 0.09, 6, true);
  b.lamp("dz", [0, 3.1999999999999997, 9.1], "#d0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("juusha-hito", [1.8, 0, 10.6], { ...fig, cloth: "#0c140c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("juusha-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
