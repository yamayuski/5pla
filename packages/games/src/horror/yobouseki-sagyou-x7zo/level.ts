import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 映写室（x=-3〜3, z=0〜11）。映写機 eishaki, フィルム缶 kan, 巻取機 maki, 覗き窓 nozoki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2c28");
  const wall = b.mat("#584038");
  const ceil = b.mat("#1c1410");
  b.room("ey", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060404"), { locked: true, interactive: false });
  b.register("eishaki", b.box("eishaki", [0.8, 1.2, 1.4], [-2.2, 0.6, 3.5], b.mat("#404038")));
  b.register("kan", b.box("kan", [0.8, 0.5, 0.8], [2.4, 0.25, 4], b.mat("#807868")));
  b.register("maki", b.box("maki", [0.6, 0.9, 0.5], [-2.5, 0.45, 7], b.mat("#585048")));
  b.register("nozoki", b.box("nozoki", [1.0, 0.6, 0.1], [2.9, 1.5, 8], b.mat("#181818")));
  b.sign("ey-s", ["映写室", "上映中　入室禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a02020", fg: "#fff0d0" });
  b.lamp("ey", [0, 2.5999999999999996, 3.3], "#ffd8a0", 0.09, 6, true);
  b.lamp("ey", [0, 2.5999999999999996, 7.699999999999999], "#ffd8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kankyaku", [1.6, 0, 8.6], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kankyaku2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
