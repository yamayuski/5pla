import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 閉館した映画館の映写室と客席（x=-3〜3, z=0〜13）。映写機 eishaki, フィルム缶 can, 巻き戻し台 makimodoshi, 客席 seki, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706860");
  const wall = b.mat("#403830");
  const ceil = b.mat("#06040a");
  b.room("eg", [0, 0, 6.5], 6, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010002"), { locked: true, interactive: false });
  b.register("eishaki", b.box("eishaki", [1.0, 1.2, 0.8], [-2.0, 0.6, 2.8], b.mat("#404040")));
  b.register("can", b.box("can", [0.8, 0.5, 0.8], [2.0, 0.25, 4.8], b.mat("#808070")));
  b.register("makimodoshi", b.box("makimodoshi", [1.2, 1.0, 0.6], [-2.0, 0.5, 7.8], b.mat("#505050")));
  b.register("seki", b.box("seki", [1.6, 0.8, 0.8], [2.0, 0.4, 9.8], b.mat("#802020")));
  b.sign("eg-s", ["映写室", "上映　中　は　客席　を　見　ない　こと"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#06040a", fg: "#ffd8c0" });
  b.lamp("eg", [0, 2.8, 3.9], "#ffd8c0", 0.09, 6, true);
  b.lamp("eg", [0, 2.8, 9.1], "#ffd8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("eg-hito", [0.0, 0, 11.4], { ...fig, cloth: "#010002", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("eg-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
