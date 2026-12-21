import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 防空壕の坑道（x=-1.5〜1.5, z=0〜13）。点呼表 roll、木の扉 hatch、ランプ棚 shelf2、井戸 well、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a3830");
  const wall = b.mat("#585448");
  const ceil = b.mat("#484438");
  b.room("gou", [0, 0, 6.5], 3, 13, 2.3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#302820"), { locked: true, interactive: false });
  b.register("roll", b.box("roll", [0.8, 0.6, 0.05], [0, 1.5, 3], b.mat("#d0c8a8")));
  b.register("hatch", b.box("hatch", [0.9, 1.6, 0.1], [-1.4, 0.8, 6], b.mat("#503820")));
  b.register("shelf2", b.box("shelf2", [0.4, 0.6, 1.0], [1.3, 0.8, 8], b.mat("#5a4a30")));
  b.register("well", b.cylinder("well", 0.5, 0.5, [0, 0.25, 11], b.mat("#383838")));
  b.sign("roll-s", ["点呼　十二名", "異常なし"], [0.8, 0.4], [0, 1.9, 12.9], Math.PI, { bg: "#181408", fg: "#e8d8a0" });
  b.lamp("gou", [0, 2.1, 3.5], "#ffb060", 0.2, 6, true);
  b.lamp("gou", [0, 2.1, 9], "#ff9850", 0.18, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shoko", [1.0, 0, 5], { ...fig, cloth: "#504838", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tai", [0, 0, 12.2], { ...fig, cloth: "#303028", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
