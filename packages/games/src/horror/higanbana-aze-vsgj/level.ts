import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 彼岸花の畦道と、野道の小屋（x=-3〜3, z=0〜13）。彼岸花の群れ higan, 道標 doukyo, 小さな祠 hokora, 供え物 sonae, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#504048");
  const wall = b.mat("#685060");
  const ceil = b.mat("#201018");
  b.room("hg", [0, 0, 6.5], 6, 13, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060408"), { locked: true, interactive: false });
  b.register("higan", b.box("higan", [2.6, 0.9, 0.6], [-1.2, 0.45, 3], b.mat("#c02030")));
  b.register("doukyo", b.box("doukyo", [0.3, 1.0, 0.3], [2.6, 0.5, 5], b.mat("#808078")));
  b.register("hokora", b.box("hokora", [0.8, 0.9, 0.6], [-2.4, 0.45, 8], b.mat("#605848")));
  b.register("sonae", b.box("sonae", [0.3, 0.2, 0.3], [2.5, 0.95, 10], b.mat("#e0d8b0")));
  b.sign("hg-s", ["野道の小屋", "彼岸　夜道　一人"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#401828", fg: "#ffe0e8" });
  b.lamp("hg", [0, 2.4, 3.9], "#ff6080", 0.09, 6, true);
  b.lamp("hg", [0, 2.4, 9.1], "#ff6080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("higan-onna", [1.6, 0, 10.6], { ...fig, cloth: "#d0b0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("higan-onna2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
