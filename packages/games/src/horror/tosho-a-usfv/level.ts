import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 停車中の移動図書館車の車内と周辺（x=-2〜2, z=0〜11）。書架 shoka, 返却箱 henkyaku, 貸出机 kashidashi, 踏み台 fumidai, 後部ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a08860");
  const wall = b.mat("#6a5030");
  const ceil = b.mat("#0a0806");
  b.room("tg", [0, 0, 5.5], 4, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("shoka", b.box("shoka", [1.6, 2.0, 0.4], [-1.6, 1.0, 2.6], b.mat("#7a5a38")));
  b.register("henkyaku", b.box("henkyaku", [0.8, 0.9, 0.6], [1.4, 0.45, 4.6], b.mat("#4a6a5a")));
  b.register("kashidashi", b.box("kashidashi", [1.4, 1.0, 0.6], [-1.4, 0.5, 6.8], b.mat("#8a6a48")));
  b.register("fumidai", b.box("fumidai", [0.6, 0.4, 0.6], [1.4, 0.2, 8.4], b.mat("#a09070")));
  b.sign("tg-s", ["車内", "本日　の　返却　延滞　数　を　確認"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0a0806", fg: "#ffe0a8" });
  b.lamp("tg", [0, 2.4, 3.3], "#ffe0a8", 0.09, 6, true);
  b.lamp("tg", [0, 2.4, 7.699999999999999], "#ffe0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tg-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
