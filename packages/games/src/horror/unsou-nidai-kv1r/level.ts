import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** トラックの荷台と運転席の後ろ（x=-2〜2, z=0〜13）。荷台の扉 tobira, 積荷リスト list, 段ボール箱 hako, 固定ベルト belt, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585858");
  const wall = b.mat("#6a6a68");
  const ceil = b.mat("#2c2c2c");
  b.room("un", [0, 0, 6.5], 4, 13, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("hako", b.box("hako", [1.0, 1.0, 1.0], [-1.2, 0.5, 4], b.mat("#a08050")));
  b.register("list", b.box("list", [0.4, 0.05, 0.3], [1.6, 0.95, 6], b.mat("#e0e0d0")));
  b.register("belt", b.box("belt", [0.1, 0.1, 1.5], [-1.7, 1.0, 8], b.mat("#d0a020")));
  b.register("tobira", b.box("tobira", [1.4, 1.8, 0.1], [0, 0.9, 12.5], b.mat("#404040")));
  b.sign("un-s", ["荷台", "積荷　十二個"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#404040", fg: "#f0f0f0" });
  b.lamp("un", [0, 2.1999999999999997, 3.9], "#ffe0a0", 0.09, 6, true);
  b.lamp("un", [0, 2.1999999999999997, 9.1], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hako-hito", [0.5, 0, 10.2], { ...fig, cloth: "#383028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hako-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
