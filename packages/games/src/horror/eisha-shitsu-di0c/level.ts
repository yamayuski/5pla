import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 名画座の映写室（x=-2.5〜2.5, z=0〜11）。映写機 projector、フィルム缶 reel、覗き窓 window2、巻き戻し台 rewind、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c2a28");
  const wall = b.mat("#403c38");
  const ceil = b.mat("#1c1a18");
  b.room("ey", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201c18"), { locked: true, interactive: false });
  b.register("projector", b.box("projector", [0.7, 0.8, 1.2], [0, 0.9, 5], b.mat("#383c40")));
  b.register("reel", b.cylinder("reel", 0.5, 0.2, [-2.0, 0.9, 3], b.mat("#606468")));
  b.register("window2", b.box("window2", [0.05, 0.6, 1.0], [2.45, 1.6, 7.5], b.mat("#304050")));
  b.register("rewind", b.box("rewind", [0.9, 0.9, 0.5], [-2.0, 0.45, 9], b.mat("#504840")));
  b.sign("ey-s", ["映写室", "上映中は入室禁止"], [0.8, 0.4], [0, 2.2, 10.9], Math.PI, { bg: "#200808", fg: "#f0d0b0" });
  b.lamp("ey", [0, 2.4, 4], "#ffd8a0", 0.16, 6, true);
  b.lamp("ey", [0, 2.4, 8], "#ffc890", 0.14, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku", [1.6, 0, 8], { ...fig, cloth: "#181820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hanshi", [0, 0, 10.2], { ...fig, cloth: "#080810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
