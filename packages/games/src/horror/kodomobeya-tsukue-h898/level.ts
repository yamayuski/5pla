import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/**
 * 子供部屋（x=-3〜3, z=0〜9）。学習机 desk（register）、引き出し drawer-a/b/c（register）、二段ベッド bunk（register）、
 * 窓のカーテン curtain、出口 exit-door。人影 kid は机の椅子、shadow はベッドの上段。
 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8906a");
  const wall = b.mat("#e8e0c8");
  const ceil = b.mat("#f4efdc");
  b.room("kids", [0, 0, 4.5], 6, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#8a6a4a"), { locked: true, interactive: false });
  b.register("desk", b.box("desk", [1.4, 0.75, 0.7], [1.5, 0.38, 8.5], b.mat("#c8a870")));
  const names = ["a", "b", "c"];
  for (let i = 0; i < 3; i++) {
    b.register("drawer-" + names[i], b.box("drawer-" + names[i], [0.4, 0.2, 0.04], [1.5 + (i - 1) * 0.45, 0.6, 8.14], b.mat("#8a6a3a")));
  }
  b.register("bunk", b.box("bunk", [1.0, 1.6, 2.0], [-2.3, 0.8, 6], b.mat("#6a8aa8")));
  b.sign("diary", ["にっき", "つづき　＋ 1"], [0.5, 0.3], [1.5, 1.3, 8.85], Math.PI, { bg: "#f8f0d0", fg: "#222" });
  b.sign("calendar", ["引っ越し", "明日"], [0.6, 0.6], [2.95, 1.6, 5], -Math.PI / 2, { bg: "#f4f0d8", fg: "#c02020" });
  b.lamp("kids", [0, 2.5, 3], "#fff0c8", 0.35, 7, true);
  b.lamp("kids", [0, 2.5, 7], "#ffe8b0", 0.25, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kid", [1.5, 0, 7.5], { ...fig, cloth: "#c8a888", height: 0.75 }, false).rotation.y = Math.PI;
  b.figure("shadow", [-2.3, 0.8, 6], { ...fig, cloth: "#10101a", height: 0.9 }, false).rotation.y = Math.PI / 2;
  return {};
};
