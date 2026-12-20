import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 年金事務所の待合と窓口（x=-3〜3, z=0〜11）。発券機 hakken, 番号表示 hyoji, 窓口 madoguchi, 記入台 kinyu, 通用口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8b8a8");
  const wall = b.mat("#908878");
  const ceil = b.mat("#0c0c0a");
  b.room("nk", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("hakken", b.box("hakken", [0.5, 1.2, 0.5], [-2.4, 0.6, 2.2], b.mat("#4060a0")));
  b.register("hyoji", b.box("hyoji", [1.6, 0.5, 0.2], [0.0, 2.5, 10.6], b.mat("#201000")));
  b.register("madoguchi", b.box("madoguchi", [2.0, 1.0, 0.6], [1.6, 0.5, 7.6], b.mat("#a09888")));
  b.register("kinyu", b.box("kinyu", [1.2, 1.0, 0.5], [-1.8, 0.5, 5.2], b.mat("#b0a898")));
  b.sign("nk-s", ["待合", "順番に　お呼びします　整理券　を　お持ちください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0c0c0a", fg: "#f0f0e0" });
  b.lamp("nk", [0, 2.8, 3.3], "#f0f0e0", 0.09, 6, true);
  b.lamp("nk", [0, 2.8, 7.699999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nk-hito", [0.0, 0, 9.0], { ...fig, cloth: "#020200", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
