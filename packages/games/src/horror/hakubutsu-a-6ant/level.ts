import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 資料館の展示室（x=-3〜3, z=0〜12）。ジオラマ diorama, 農具展示 nogu, 解説パネル panel, 土器ケース doki, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9078");
  const wall = b.mat("#6a6048");
  const ceil = b.mat("#0a0806");
  b.room("hk", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("diorama", b.box("diorama", [2.4, 0.8, 1.6], [-1.6, 0.4, 2.6], b.mat("#6a7a48")));
  b.register("nogu", b.box("nogu", [1.6, 1.0, 0.6], [2.0, 0.5, 4.6], b.mat("#7a5a3a")));
  b.register("panel", b.box("panel", [1.2, 1.0, 0.1], [-2.6, 1.4, 7.0], b.mat("#e0d8b8")));
  b.register("doki", b.box("doki", [1.0, 1.0, 1.0], [2.0, 0.5, 9.0], b.mat("#3a4a58")));
  b.sign("hk-s", ["展示室", "時代　順路　あなたの村"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0a0806", fg: "#f0e0b0" });
  b.lamp("hk", [0, 3.0, 3.5999999999999996], "#f0e0b0", 0.09, 6, true);
  b.lamp("hk", [0, 3.0, 8.399999999999999], "#f0e0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#030201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
