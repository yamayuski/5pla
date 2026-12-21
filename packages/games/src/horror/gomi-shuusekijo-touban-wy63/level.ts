import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地裏のゴミ集積所の小屋（x=-3〜3, z=0〜11）。ゴミ袋 fukuro, ネット net, 当番札 touban, カラス避け karasu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a58");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#222220");
  b.room("gs", [0, 0, 5.5], 6, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("fukuro", b.box("fukuro", [1.2, 0.8, 1.0], [-1.8, 0.4, 3], b.mat("#303838")));
  b.register("net", b.box("net", [1.0, 0.1, 0.8], [2.2, 0.9, 5], b.mat("#c0a040")));
  b.register("touban", b.box("touban", [0.4, 0.5, 0.05], [-2.9, 1.4, 7.5], b.mat("#e0e0d0")));
  b.register("karasu", b.box("karasu", [0.3, 0.4, 0.3], [2.5, 1.5, 9.2], b.mat("#101010")));
  b.sign("gs-s", ["集積所", "燃えるゴミ　火・金　朝八時まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#303430", fg: "#f0fff0" });
  b.lamp("gs", [0, 2.1999999999999997, 3.3], "#d8e8d0", 0.09, 6, true);
  b.lamp("gs", [0, 2.1999999999999997, 7.699999999999999], "#d8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gomi-hito", [1.8, 0, 8.8], { ...fig, cloth: "#0c0c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gomi-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
