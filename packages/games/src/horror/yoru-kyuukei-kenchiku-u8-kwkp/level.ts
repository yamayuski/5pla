import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 建築現場の地下二階（x=-3.5〜3.5, z=0〜13）。型枠 katawaku, 鉄筋 tekkin, 資材ランプ ranpu, 配管 haikan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a76");
  const wall = b.mat("#8a8a86");
  const ceil = b.mat("#3a3a38");
  b.room("yk", [0, 0, 6.5], 7, 13, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("katawaku", b.box("katawaku", [2.0, 2.0, 0.3], [-2.5, 1.0, 3], b.mat("#a08050")));
  b.register("tekkin", b.box("tekkin", [1.4, 0.6, 1.4], [2.0, 0.3, 5.5], b.mat("#6a4a38")));
  b.register("ranpu", b.box("ranpu", [0.3, 0.4, 0.3], [-2.8, 1.2, 8.5], b.mat("#e0c040")));
  b.register("haikan", b.box("haikan", [0.2, 0.2, 2.0], [3.2, 2.4, 10], b.mat("#a0a8a0")));
  b.sign("yk-s", ["地下二階", "明朝　コンクリート打設　（型枠内　立入禁止）"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#404038", fg: "#fff0c0" });
  b.lamp("yk", [0, 2.6999999999999997, 3.9], "#fff0b0", 0.09, 6, true);
  b.lamp("yk", [0, 2.6999999999999997, 9.1], "#fff0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 11.8], { ...fig, cloth: "#080806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
