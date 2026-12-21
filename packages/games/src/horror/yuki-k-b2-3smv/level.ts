import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雪の屋根と軒下（x=-3〜3, z=0〜13）。雪スコップ shovel, 煙突 entotsu, 雪庇 sekkei, 梯子 hashigo, 屋根裏の窓 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8b0");
  const wall = b.mat("#c0c8d0");
  const ceil = b.mat("#404850");
  b.room("yk", [0, 0, 6.5], 6, 13, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020305"), { locked: true, interactive: false });
  b.register("shovel", b.box("shovel", [0.1, 1.2, 0.4], [-2.2, 0.6, 3], b.mat("#a06020")));
  b.register("entotsu", b.box("entotsu", [0.6, 1.6, 0.6], [2.3, 0.8, 5], b.mat("#604040")));
  b.register("sekkei", b.box("sekkei", [2.0, 0.6, 0.8], [-1.6, 0.3, 8], b.mat("#f0f4f8")));
  b.register("hashigo", b.box("hashigo", [0.2, 2.0, 0.5], [2.6, 1.0, 10.5], b.mat("#806040")));
  b.sign("yk-s", ["屋根への階段", "吹雪の夜は　一人で　上がらない"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#303840", fg: "#e8f4ff" });
  b.lamp("yk", [0, 2.8, 3.9], "#e0f0ff", 0.09, 6, true);
  b.lamp("yk", [0, 2.8, 9.1], "#e0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#050608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
