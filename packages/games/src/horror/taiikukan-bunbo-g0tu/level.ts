import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 体育館の用具室（x=-3〜3, z=0〜11）。跳び箱 tobibako、マット置き場 mat3、用具台帳 yougudai、バスケットゴール goal、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9c8458");
  const wall = b.mat("#b49c6c");
  const ceil = b.mat("#7c6840");
  b.room("tb", [0, 0, 5.5], 6, 11, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2418"), { locked: true, interactive: false });
  b.register("tobibako", b.box("tobibako", [1.2, 1.4, 0.8], [-1.8, 0.7, 5], b.mat("#8a5a30")));
  b.register("mat3", b.box("mat3", [2.0, 0.6, 1.0], [2.0, 0.3, 4], b.mat("#304878")));
  b.register("yougudai", b.box("yougudai", [0.5, 0.04, 0.4], [0.3, 0.9, 3], b.mat("#e8e0c8")));
  b.register("goal", b.box("goal", [1.0, 0.8, 0.1], [0, 3.0, 10.9], b.mat("#e0e0e0")));
  b.sign("tb-s", ["体育館　使用禁止", "老朽化のため"], [0.9, 0.5], [0, 2.2, 10.9], Math.PI, { bg: "#d03020", fg: "#ffffff" });
  b.lamp("tb", [0, 3.0, 4], "#e8d8a8", 0.1, 7, true);
  b.lamp("tb", [0, 3.0, 8], "#e0d0a0", 0.08, 7, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito3", [2.4, 0, 8.8], { ...fig, cloth: "#303840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito4", [0, 0, 10.0], { ...fig, cloth: "#0c1014", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
