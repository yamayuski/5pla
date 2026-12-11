import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** ビルの警備室（x=-3〜3, z=0〜11）。モニター monita2, 巡回表 junkai, 鍵箱 kagibako, 仮眠ベッド kamin, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505858");
  const wall = b.mat("#707878");
  const ceil = b.mat("#303838");
  b.room("kb", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0c0c"), { locked: true, interactive: false });
  b.register("monita2", b.box("monita2", [2.4, 1.0, 0.4], [0, 1.4, 0.6], b.mat("#202828")));
  b.register("junkai", b.box("junkai", [0.5, 0.05, 0.4], [2.3, 0.95, 3], b.mat("#f0f0e0")));
  b.register("kagibako", b.box("kagibako", [0.6, 0.8, 0.3], [-2.7, 1.4, 5], b.mat("#6a6a60")));
  b.register("kamin", b.box("kamin", [1.0, 0.5, 2.0], [2.2, 0.25, 8], b.mat("#7a8a8a")));
  b.sign("kb-s", ["警備室", "異常時は直ちに連絡"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a6a6a", fg: "#ffffff" });
  b.lamp("kb", [0, 2.4, 3.3], "#c0e0e0", 0.09, 6, true);
  b.lamp("kb", [0, 2.4, 7.699999999999999], "#c0e0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gaisha", [-1.4, 0, 8.8], { ...fig, cloth: "#2c3030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gaisha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
