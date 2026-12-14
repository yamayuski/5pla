import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田園の農機具小屋（x=-3〜3, z=0〜13）。稲刈り機 combine, 鎌 kama, 籾袋 momi, 泥の長靴 nagagutsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a38");
  const wall = b.mat("#6a6a44");
  const ceil = b.mat("#1e1e10");
  b.room("nk", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060604"), { locked: true, interactive: false });
  b.register("combine", b.box("combine", [1.4, 1.4, 2.0], [-1.6, 0.7, 4], b.mat("#c06030")));
  b.register("kama", b.box("kama", [0.4, 0.04, 0.1], [2.7, 1.4, 5.5], b.mat("#a0a8a8")));
  b.register("momi", b.box("momi", [0.7, 0.6, 0.4], [-2.4, 0.3, 9.5], b.mat("#d8c890")));
  b.register("nagagutsu", b.box("nagagutsu", [0.3, 0.4, 0.4], [2.4, 0.2, 11], b.mat("#304030")));
  b.sign("nk-s", ["農機具小屋", "収穫　二十アール"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#383818", fg: "#fff4c8" });
  b.lamp("nk", [0, 3.0, 3.9], "#ffe8a0", 0.09, 6, true);
  b.lamp("nk", [0, 3.0, 9.1], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nouka-hito", [1.6, 0, 10.8], { ...fig, cloth: "#14140a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nouka-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
