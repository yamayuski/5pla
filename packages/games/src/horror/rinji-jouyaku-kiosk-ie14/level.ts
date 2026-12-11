import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 駅ナカ書店（x=-3〜3, z=0〜10）。レジ reji2、返品の山 henpin、新刊の平台 hiradai、防犯ミラー mirror3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80786c");
  const wall = b.mat("#a09888");
  const ceil = b.mat("#68604c");
  b.room("ek", [0, 0, 5.0], 6, 10, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#28241c"), { locked: true, interactive: false });
  b.register("reji2", b.box("reji2", [1.2, 1.0, 0.6], [-1.6, 0.5, 3.5], b.mat("#504840")));
  b.register("henpin", b.box("henpin", [1.0, 0.8, 0.8], [2.2, 0.4, 4], b.mat("#c8b890")));
  b.register("hiradai", b.box("hiradai", [2.0, 0.8, 1.0], [0, 0.4, 6.5], b.mat("#785830")));
  b.register("mirror3", b.box("mirror3", [0.8, 0.6, 0.05], [2.9, 2.0, 8], b.mat("#a8b8c0")));
  b.sign("ek-s", ["本日　閉店", "またのご来店を"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#204878", fg: "#ffffff" });
  b.lamp("ek", [0, 2.5, 3], "#e8e4d0", 0.1, 6, true);
  b.lamp("ek", [0, 2.5, 7], "#e0dcc8", 0.08, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku7", [-1.8, 0, 8.4], { ...fig, cloth: "#383838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku8", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
