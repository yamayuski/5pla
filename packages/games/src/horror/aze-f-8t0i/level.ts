import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の水田とあぜ道（x=-3〜3, z=0〜13）。水門 suimon, 田んぼの水面 tanbo, 案山子 kakashi, 軽トラ keitora, 農具小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a30");
  const wall = b.mat("#28301e");
  const ceil = b.mat("#0a0e12");
  b.room("az", [0, 0, 6.5], 6, 13, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("suimon", b.box("suimon", [1.0, 0.8, 0.3], [-2.2, 0.4, 3.0], b.mat("#6a6a60")));
  b.register("kakashi", b.box("kakashi", [0.3, 1.6, 0.3], [2.2, 0.8, 5.6], b.mat("#8a7a50")));
  b.register("keitora", b.box("keitora", [1.6, 1.2, 2.6], [-2.0, 0.6, 8.0], b.mat("#a0a890")));
  b.register("yuusen", b.box("yuusen", [0.6, 0.1, 0.6], [1.8, 0.05, 10.0], b.mat("#304050")));
  b.sign("az-s", ["あぜ道", "夜間見回り　歩いたら　止まらない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0e12", fg: "#c8d8e8" });
  b.lamp("az", [0, 3.8, 3.9], "#c8d8e8", 0.09, 6, true);
  b.lamp("az", [0, 3.8, 9.1], "#c8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("az-hito", [0.0, 0, 11.4], { ...fig, cloth: "#040404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("az-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
