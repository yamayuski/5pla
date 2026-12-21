import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 飲み屋街の路地裏の配電盤前（x=-3〜3, z=0〜13）。配電盤 haiden, 看板 kanban2, 室外機 shitsugaiki, ビールケース biru, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383048");
  const wall = b.mat("#282038");
  const ceil = b.mat("#18141c");
  b.room("ny", [0, 0, 6.5], 6, 13, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06040a"), { locked: true, interactive: false });
  b.register("haiden", b.box("haiden", [0.8, 1.2, 0.3], [-2.6, 0.6, 3], b.mat("#606060")));
  b.register("kanban2", b.box("kanban2", [1.6, 0.6, 0.1], [2.8, 3.0, 6], b.mat("#c02060")));
  b.register("shitsugaiki", b.box("shitsugaiki", [0.8, 0.8, 0.5], [-2.4, 0.4, 8], b.mat("#909090")));
  b.register("biru", b.box("biru", [0.8, 0.6, 0.5], [2.3, 0.3, 10], b.mat("#c08030")));
  b.sign("ny-s", ["路地", "本日　閉店"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#a02070", fg: "#ffe0f4" });
  b.lamp("ny", [0, 4.0, 3.9], "#ff60c0", 0.09, 6, true);
  b.lamp("ny", [0, 4.0, 9.1], "#ff60c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("neon-hito", [1.6, 0, 10.6], { ...fig, cloth: "#100818", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("neon-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
