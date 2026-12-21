import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 田舎の踏切（x=-4〜4, z=0〜14）。遮断機 shadanki, 警報機 keihouki, 線路 senro, 駅名標 hyoushiki, 家路の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505058");
  const wall = b.mat("#606068");
  const ceil = b.mat("#303038");
  b.room("fk", [0, 0, 7.0], 8, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030304"), { locked: true, interactive: false });
  b.register("shadanki", b.box("shadanki", [3.0, 0.1, 0.1], [-1.5, 1.0, 3], b.mat("#e8e8e0")));
  b.register("keihouki", b.box("keihouki", [0.3, 2.4, 0.3], [2.5, 1.2, 3], b.mat("#c0c0c0")));
  b.register("senro", b.box("senro", [0.1, 0.05, 6], [0, 0.03, 8], b.mat("#505050")));
  b.register("hyoushiki", b.box("hyoushiki", [0.8, 0.5, 0.05], [-3.5, 1.6, 11], b.mat("#e0e0d8")));
  b.sign("fk-s", ["踏切", "カン　カン　カン　（通過中）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#404048", fg: "#f0f0a0" });
  b.lamp("fk", [0, 3.8, 4.2], "#f0e0a0", 0.09, 6, true);
  b.lamp("fk", [0, 3.8, 9.799999999999999], "#f0e0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fk-hito", [0.0, 0, 12.5], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
