import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 無人ジムのマシンエリアとロッカー（x=-3〜3, z=0〜13）。ランニングマシン mashin, ダンベル棚 dumbell, 鏡 kagami, ロッカー locker, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8b0");
  const wall = b.mat("#606870");
  const ceil = b.mat("#060810");
  b.room("kt", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000104"), { locked: true, interactive: false });
  b.register("mashin", b.box("mashin", [1.0, 1.2, 2.0], [-2.0, 0.6, 3.0], b.mat("#303840")));
  b.register("dumbell", b.box("dumbell", [1.8, 1.2, 0.5], [2.2, 0.6, 5.4], b.mat("#404850")));
  b.register("kagami", b.box("kagami", [2.0, 2.0, 0.1], [0.0, 1.0, 12.7], b.mat("#a0c0d0")));
  b.register("locker", b.box("locker", [1.6, 1.8, 0.5], [-2.4, 0.9, 8.6], b.mat("#506078")));
  b.sign("kt-s", ["マシンエリア", "夜間　無人　運転　中　入館　履歴　要　確認"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#060810", fg: "#e0f0ff" });
  b.lamp("kt", [0, 3.0, 3.9], "#e0f0ff", 0.09, 6, true);
  b.lamp("kt", [0, 3.0, 9.1], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 11.0], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
