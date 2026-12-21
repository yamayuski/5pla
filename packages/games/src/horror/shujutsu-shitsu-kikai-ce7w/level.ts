import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 手術室（x=-3〜3, z=0〜11）。器械台 kikaidai, 無影灯 muei, 手術台 shujutsudai, 手洗い場 tearai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0c8b8");
  const wall = b.mat("#c8e8d8");
  const ceil = b.mat("#688878");
  b.room("sj", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14241c"), { locked: true, interactive: false });
  b.register("kikaidai", b.box("kikaidai", [1.2, 0.9, 0.7], [-2.2, 0.45, 3.5], b.mat("#b0b8b8")));
  b.register("muei", b.box("muei", [1.0, 0.2, 1.0], [0, 2.8, 5.5], b.mat("#e8e8e0")));
  b.register("shujutsudai", b.box("shujutsudai", [0.9, 0.9, 2.0], [0, 0.45, 5.5], b.mat("#a0b0a8")));
  b.register("tearai", b.box("tearai", [1.0, 0.9, 0.5], [2.3, 0.45, 9], b.mat("#c0c8c8")));
  b.sign("sj-s", ["手術室", "本日の手術　終了"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#308868", fg: "#ffffff" });
  b.lamp("sj", [0, 2.8, 3.3], "#e8fff0", 0.09, 6, true);
  b.lamp("sj", [0, 2.8, 7.699999999999999], "#e8fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shujutsui", [1.6, 0, 8.8], { ...fig, cloth: "#58a088", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shujutsui2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
