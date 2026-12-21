import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 正月の古い座敷（x=-3〜3, z=0〜11）。福笑いの盤 fukuwarai, 目のパーツ me, 口のパーツ kuchi, 年賀状の山 nenga, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a6a50");
  const wall = b.mat("#a08060");
  const ceil = b.mat("#3a2c1c");
  b.room("fw", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("fukuwarai", b.box("fukuwarai", [1.2, 0.05, 1.2], [-1.2, 0.05, 3.2], b.mat("#f0d8b8")));
  b.register("me", b.box("me", [0.2, 0.1, 0.2], [2.5, 0.95, 4.5], b.mat("#202020")));
  b.register("kuchi", b.box("kuchi", [0.3, 0.1, 0.2], [-2.5, 0.95, 7], b.mat("#c02020")));
  b.register("nenga", b.box("nenga", [0.5, 0.3, 0.4], [2.5, 0.95, 9], b.mat("#e0d0c0")));
  b.sign("fw-s", ["座敷", "正月　二日　福笑い"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#703820", fg: "#fff0d0" });
  b.lamp("fw", [0, 2.4, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("fw", [0, 2.4, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fuku-obaa", [1.6, 0, 8.8], { ...fig, cloth: "#f0e0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fuku-obaa2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
