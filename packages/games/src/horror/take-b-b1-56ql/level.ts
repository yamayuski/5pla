import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の竹林の小道（x=-3〜3, z=0〜14）。道しるべ shirube, 竹の束 take, 石灯籠 toro, 祠 hokora, 竹垣の木戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#405030");
  const wall = b.mat("#506040");
  const ceil = b.mat("#182010");
  b.room("tk", [0, 0, 7.0], 6, 14, 4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000100"), { locked: true, interactive: false });
  b.register("shirube", b.box("shirube", [0.2, 1.2, 0.2], [-1.8, 0.6, 3], b.mat("#806040")));
  b.register("take", b.box("take", [0.4, 3.0, 0.4], [2.4, 1.5, 5], b.mat("#608040")));
  b.register("toro", b.box("toro", [0.5, 1.0, 0.5], [-2.2, 0.5, 8], b.mat("#909088")));
  b.register("hokora", b.box("hokora", [0.8, 0.8, 0.6], [2.1, 0.4, 10.5], b.mat("#705030")));
  b.sign("tk-s", ["竹林の入口", "夕刻以降　脇道に入らぬこと"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#283018", fg: "#e0f0b8" });
  b.lamp("tk", [0, 3.8, 4.2], "#c8e0a0", 0.09, 6, true);
  b.lamp("tk", [0, 3.8, 9.799999999999999], "#c8e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 12.4], { ...fig, cloth: "#040602", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
