import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 競輪場の選手宿舎の廊下（x=-2.5〜2.5, z=0〜11）。出走表 shussou、車番札の箱 shaban、自転車ラック rack3、洗面所の鏡 kagami7、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#908870");
  const ceil = b.mat("#584c3c");
  b.room("kr", [0, 0, 5.5], 5, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201810"), { locked: true, interactive: false });
  b.register("shussou", b.box("shussou", [0.5, 0.04, 0.4], [-1.8, 0.95, 3], b.mat("#f0e8d0")));
  b.register("shaban", b.box("shaban", [0.5, 0.3, 0.4], [1.9, 0.9, 4.5], b.mat("#a03020")));
  b.register("rack3", b.box("rack3", [1.8, 1.0, 0.4], [-2.1, 0.5, 7], b.mat("#606870")));
  b.register("kagami7", b.box("kagami7", [0.9, 0.8, 0.05], [2.4, 1.5, 9], b.mat("#a8b8c0")));
  b.sign("kr-s", ["宿舎", "明日の出走　九車立て"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#206030", fg: "#ffffff" });
  b.lamp("kr", [0, 2.4, 3.3], "#e8dcb8", 0.09, 6, true);
  b.lamp("kr", [0, 2.4, 7.699999999999999], "#e8dcb8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("senshu", [1.6, 0, 8.4], { ...fig, cloth: "#2040a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("senshu2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
