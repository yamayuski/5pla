import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 中古車展示場の屋内展示場（x=-4〜4, z=0〜14）。展示車 car2、鍵ボックス kagibox、見積書 mitsumori、洗車ブラシ burashi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6e74");
  const wall = b.mat("#8a8e96");
  const ceil = b.mat("#40444a");
  b.room("cj", [0, 0, 7.0], 8, 14, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0e1012"), { locked: true, interactive: false });
  b.register("car2", b.box("car2", [1.8, 1.4, 4.0], [-2.2, 0.7, 5], b.mat("#802020")));
  b.register("kagibox", b.box("kagibox", [0.5, 0.6, 0.2], [3.2, 1.4, 3], b.mat("#808080")));
  b.register("mitsumori", b.box("mitsumori", [0.4, 0.05, 0.3], [2.6, 0.95, 6], b.mat("#f0f0e0")));
  b.register("burashi", b.box("burashi", [0.4, 1.6, 0.4], [3.2, 0.8, 10], b.mat("#404040")));
  b.sign("cj-s", ["展示場", "全車　試乗可"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#d02020", fg: "#ffffff" });
  b.lamp("cj", [0, 4.0, 4.2], "#d8e8ff", 0.09, 6, true);
  b.lamp("cj", [0, 4.0, 9.799999999999999], "#d8e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sales", [1.6, 0, 11.4], { ...fig, cloth: "#202838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sales2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
