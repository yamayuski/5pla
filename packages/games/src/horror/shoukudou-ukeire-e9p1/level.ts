import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 社員食堂（x=-4〜4, z=0〜12）。券売機 kenbaiki、配膳カウンター counter2、盆の山 bon、厨房の暖簾 noren、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a09880");
  const wall = b.mat("#c0b8a0");
  const ceil = b.mat("#6a6450");
  b.room("sk", [0, 0, 6.0], 8, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c14"), { locked: true, interactive: false });
  b.register("kenbaiki", b.box("kenbaiki", [0.8, 1.6, 0.6], [-3.4, 0.8, 3], b.mat("#b0b0a8")));
  b.register("counter2", b.box("counter2", [3.0, 1.0, 0.7], [1.5, 0.5, 6], b.mat("#908878")));
  b.register("bon", b.box("bon", [0.6, 0.8, 0.5], [-3.2, 0.4, 7], b.mat("#587048")));
  b.register("noren", b.box("noren", [1.8, 0.9, 0.05], [1.0, 1.6, 9.8], b.mat("#2a4a8a")));
  b.sign("sk-s", ["食堂", "本日の定食　　売り切れ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#b04020", fg: "#ffffff" });
  b.lamp("sk", [0, 2.8, 3.5999999999999996], "#fff4d0", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 8.399999999999999], "#fff4d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("itamae", [2.0, 0, 8.6], { ...fig, cloth: "#e8e0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("itamae2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
