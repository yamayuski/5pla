import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業ロープウェイの駅舎（x=-3〜3, z=0〜14）。ゴンドラ gondora, 切符売り場 kippu, 運行表 unkou, 制御レバー lever, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a44");
  const wall = b.mat("#5a5a54");
  const ceil = b.mat("#2a2a26");
  b.room("rw", [0, 0, 7.0], 6, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030302"), { locked: true, interactive: false });
  b.register("gondora", b.box("gondora", [1.4, 1.6, 1.6], [-1.5, 0.8, 6], b.mat("#a03030")));
  b.register("kippu", b.box("kippu", [1.0, 1.0, 0.4], [2.6, 0.5, 2], b.mat("#6a5a40")));
  b.register("unkou", b.box("unkou", [0.8, 0.6, 0.05], [-2.9, 1.5, 10], b.mat("#d0c8a0")));
  b.register("lever", b.box("lever", [0.2, 1.0, 0.2], [2.5, 0.5, 9], b.mat("#707070")));
  b.sign("rw-s", ["山麓駅", "営業終了　（再開の予定は　ありません）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#404038", fg: "#e8f0d8" });
  b.lamp("rw", [0, 3.1999999999999997, 4.2], "#d8e0c8", 0.09, 6, true);
  b.lamp("rw", [0, 3.1999999999999997, 9.799999999999999], "#d8e0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rw-hito", [0.0, 0, 12.5], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rw-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
