import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 市立美術館の展示室と回廊（x=-3〜3, z=0〜12）。肖像画 shozo, 彫像 chozo, 解説パネル panel, ベンチ bench, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8c0b0");
  const wall = b.mat("#a8a090");
  const ceil = b.mat("#0e0c0a");
  b.room("bj", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("shozo", b.box("shozo", [1.2, 1.6, 0.1], [-2.8, 1.7, 2.6], b.mat("#4a3a2a")));
  b.register("chozo", b.box("chozo", [0.6, 1.8, 0.6], [1.8, 0.9, 4.6], b.mat("#d0ccc0")));
  b.register("panel", b.box("panel", [0.8, 0.6, 0.1], [-2.8, 1.4, 7.0], b.mat("#e0e0d8")));
  b.register("bench", b.box("bench", [1.8, 0.5, 0.6], [0.0, 0.25, 9.0], b.mat("#303030")));
  b.sign("bj-s", ["展示室", "常設展　撮影禁止　閉館後　立入禁止"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#0e0c0a", fg: "#fff0d0" });
  b.lamp("bj", [0, 3.4, 3.5999999999999996], "#fff0d0", 0.09, 6, true);
  b.lamp("bj", [0, 3.4, 8.399999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bj-hito", [0.0, 0, 10.6], { ...fig, cloth: "#030200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bj-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
