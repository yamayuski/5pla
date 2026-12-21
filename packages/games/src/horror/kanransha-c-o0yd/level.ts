import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 遊園地の観覧車乗り場と整備室（x=-3〜3, z=0〜13）。ゴンドラ gondola, 操作盤 panel, 点検梯子 ladder, 係員ボックス booth, 出口ゲート exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808090");
  const wall = b.mat("#505068");
  const ceil = b.mat("#06060c");
  b.room("kr", [0, 0, 6.5], 6, 13, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010104"), { locked: true, interactive: false });
  b.register("gondola", b.box("gondola", [1.6, 1.8, 1.6], [-1.8, 0.9, 3.0], b.mat("#d04060")));
  b.register("panel", b.box("panel", [0.9, 1.2, 0.5], [2.2, 0.6, 5.2], b.mat("#506070")));
  b.register("ladder", b.box("ladder", [0.5, 2.0, 0.2], [-2.4, 1.0, 8.0], b.mat("#a0a0a0")));
  b.register("booth", b.box("booth", [1.2, 2.0, 1.2], [2.0, 1.0, 9.8], b.mat("#a08060")));
  b.sign("kr-s", ["乗り場", "本日　の　運行　は　終了　乗客　数　一　名"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#06060c", fg: "#ffd0f0" });
  b.lamp("kr", [0, 3.4, 3.9], "#ffd0f0", 0.09, 6, true);
  b.lamp("kr", [0, 3.4, 9.1], "#ffd0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 11.4], { ...fig, cloth: "#010104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
