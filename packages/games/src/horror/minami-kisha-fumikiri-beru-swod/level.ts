import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の踏切（x=-4〜4, z=0〜14）。遮断機 shadanki、警報灯 keihou、線路 senro、踏切の標識 hyoushiki、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3038");
  const wall = b.mat("#404850");
  const ceil = b.mat("#161a20");
  b.room("fk", [0, 0, 7.0], 8, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#05070a"), { locked: true, interactive: false });
  b.register("shadanki", b.box("shadanki", [0.1, 0.1, 3.0], [-3.2, 1.0, 5], b.mat("#c0c0c0")));
  b.register("keihou", b.box("keihou", [0.3, 0.3, 0.2], [3.4, 2.4, 4], b.mat("#e02020")));
  b.register("senro", b.box("senro", [4.0, 0.05, 0.2], [0, 0.03, 8], b.mat("#403830")));
  b.register("hyoushiki", b.box("hyoushiki", [0.5, 0.5, 0.05], [3.2, 1.6, 10], b.mat("#e0c020")));
  b.sign("fk-s", ["踏切", "電車に注意"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#e0a020", fg: "#202020" });
  b.lamp("fk", [0, 3.8, 4.2], "#ffa070", 0.09, 6, true);
  b.lamp("fk", [0, 3.8, 9.799999999999999], "#ffa070", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shoujo", [0.0, 0, 12.0], { ...fig, cloth: "#d0d0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shoujo2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
