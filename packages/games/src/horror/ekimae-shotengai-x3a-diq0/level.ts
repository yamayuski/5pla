import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** アーケード商店街（x=-3〜3, z=0〜16）。シャッター shutter, 張り紙 harigami, 自販機 jihanki, ベンチ bench, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#7a7a80");
  const ceil = b.mat("#2a2a30");
  b.room("sg", [0, 0, 8.0], 6, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040406"), { locked: true, interactive: false });
  b.register("shutter", b.box("shutter", [2.4, 2.4, 0.1], [-2.9, 1.2, 3.5], b.mat("#8a8a90")));
  b.register("harigami", b.box("harigami", [0.5, 0.7, 0.02], [2.9, 1.6, 6], b.mat("#f0f0d0")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [-2.5, 0.9, 10], b.mat("#c04040")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.5], [2.4, 0.25, 13], b.mat("#704820")));
  b.sign("sg-s", ["商店街", "本日　全店　臨時休業"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#3a3a44", fg: "#e0e8ff" });
  b.lamp("sg", [0, 3.8, 4.8], "#e8f0ff", 0.09, 6, true);
  b.lamp("sg", [0, 3.8, 11.2], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 14.8], { ...fig, cloth: "#05050a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
