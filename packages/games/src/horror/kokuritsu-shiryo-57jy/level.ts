import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い映画館の映写室（x=-2〜2, z=0〜8）。映写機 eishaki、フィルム缶 film、覗き窓 nozoki、整理棚 seiri、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3030");
  const wall = b.mat("#6a4848");
  const ceil = b.mat("#301c1c");
  b.room("ke", [0, 0, 4.0], 4, 8, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100808"), { locked: true, interactive: false });
  b.register("eishaki", b.box("eishaki", [0.8, 1.0, 1.2], [0, 0.5, 3], b.mat("#404040")));
  b.register("film", b.box("film", [0.6, 0.5, 0.6], [-1.4, 0.25, 4.5], b.mat("#202020")));
  b.register("nozoki", b.box("nozoki", [0.6, 0.5, 0.05], [0, 1.5, 7.8], b.mat("#303840")));
  b.register("seiri", b.box("seiri", [0.5, 1.8, 2.0], [1.7, 0.9, 5], b.mat("#604830")));
  b.sign("ke-s", ["映写室", "試写中　無断立入禁止"], [0.9, 0.45], [0, 2.3, 7.9], Math.PI, { bg: "#a02020", fg: "#ffffff" });
  b.lamp("ke", [0, 2.1999999999999997, 2.4], "#ffd8a0", 0.09, 6, true);
  b.lamp("ke", [0, 2.1999999999999997, 5.6], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku5", [0, 0, 6.6], { ...fig, cloth: "#202020", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku6", [0, 0, 7.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
