import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅前ロータリーの待合所と歩道（x=-3〜3, z=0〜13）。バス停の標識 teiryuu, ベンチ bench, 自販機 jihanki, 時刻表 jikoku, 駅への連絡口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505058");
  const wall = b.mat("#606068");
  const ceil = b.mat("#202026");
  b.room("er", [0, 0, 6.5], 6, 13, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010103"), { locked: true, interactive: false });
  b.register("teiryuu", b.box("teiryuu", [0.2, 2.4, 0.2], [-2.4, 1.2, 3], b.mat("#808890")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.0, 0.25, 5], b.mat("#605848")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [-2.4, 0.9, 8], b.mat("#a03030")));
  b.register("jikoku", b.box("jikoku", [0.8, 1.0, 0.1], [2.8, 1.6, 10], b.mat("#e0d8c0")));
  b.sign("er-s", ["ロータリー", "最終バスの後は　バスを待たない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#202028", fg: "#f0e8b0" });
  b.lamp("er", [0, 3.1999999999999997, 3.9], "#e8e0a0", 0.09, 6, true);
  b.lamp("er", [0, 3.1999999999999997, 9.1], "#e8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("er-hito", [0.0, 0, 11.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("er-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
