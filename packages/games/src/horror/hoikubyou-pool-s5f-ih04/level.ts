import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** レジャープールの流れるプール（x=-3.5〜3.5, z=0〜14）。浮き輪 ukiwa, 監視台 kanshi, ロッカー locker, 時計 clock, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80c0d0");
  const wall = b.mat("#90d0e0");
  const ceil = b.mat("#206070");
  b.room("pl", [0, 0, 7.0], 7, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040608"), { locked: true, interactive: false });
  b.register("ukiwa", b.box("ukiwa", [1.2, 0.3, 1.2], [-2.4, 0.15, 3], b.mat("#e04040")));
  b.register("kanshi", b.box("kanshi", [0.8, 2.0, 0.8], [2.8, 1.0, 5.5], b.mat("#e0e0e0")));
  b.register("locker", b.box("locker", [1.6, 1.8, 0.5], [-3.0, 0.9, 8.5], b.mat("#3070c0")));
  b.register("clock", b.box("clock", [0.5, 0.5, 0.05], [2.6, 2.4, 11], b.mat("#f0f0f0")));
  b.sign("pl-s", ["プール", "閉園後は　遊泳禁止　（流水は　停止しません）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#206070", fg: "#d0faff" });
  b.lamp("pl", [0, 3.8, 4.2], "#c0f8ff", 0.09, 6, true);
  b.lamp("pl", [0, 3.8, 9.799999999999999], "#c0f8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pl-hito", [0.0, 0, 12.8], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pl-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
