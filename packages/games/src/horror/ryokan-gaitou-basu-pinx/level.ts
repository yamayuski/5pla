import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山間のバス停（x=-3〜3, z=0〜13）。待合小屋 koya, 時刻表 jikoku2, ベンチ bench3, 街灯 gaito, 出口 exit-door（小屋の戸）。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303c30");
  const wall = b.mat("#485848");
  const ceil = b.mat("#181e18");
  b.room("bt", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("koya", b.box("koya", [1.0, 2.0, 1.0], [-2.4, 1.0, 3.5], b.mat("#585040")));
  b.register("jikoku2", b.box("jikoku2", [0.8, 1.0, 0.1], [2.8, 1.4, 5], b.mat("#e0d8c0")));
  b.register("bench3", b.box("bench3", [1.6, 0.5, 0.5], [2.0, 0.25, 8], b.mat("#604830")));
  b.register("gaito", b.box("gaito", [0.2, 2.6, 0.2], [-2.7, 1.3, 9], b.mat("#404040")));
  b.sign("bt-s", ["バス停", "最終　二十一時十二分"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#406040", fg: "#f0f8e0" });
  b.lamp("bt", [0, 2.8, 3.9], "#d8e8b0", 0.09, 6, true);
  b.lamp("bt", [0, 2.8, 9.1], "#d8e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("noriba", [1.7, 0, 9.8], { ...fig, cloth: "#202820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("noriba2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
