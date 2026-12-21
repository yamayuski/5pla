import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川橋の下の点検通路と橋脚（x=-2.5〜2.5, z=0〜13）。水位標 suii, 橋脚 kyoukaku, 浮き輪 ukiwa, 点検台 tenken, 通路の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707870");
  const wall = b.mat("#485048");
  const ceil = b.mat("#04080a");
  b.room("kk", [0, 0, 6.5], 5, 13, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.3, 2.2, 0.2], [-2.0, 1.1, 3.0], b.mat("#d0d0c0")));
  b.register("kyoukaku", b.box("kyoukaku", [1.4, 2.8, 1.4], [1.6, 1.4, 5.8], b.mat("#606860")));
  b.register("ukiwa", b.box("ukiwa", [0.7, 0.2, 0.7], [-1.9, 0.1, 8.0], b.mat("#e04030")));
  b.register("tenken", b.box("tenken", [1.4, 0.8, 0.8], [1.8, 0.4, 10.0], b.mat("#586058")));
  b.sign("kk-s", ["点検通路", "増水　注意　水位　は　今　何　メートル　か"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#04080a", fg: "#a0d0e0" });
  b.lamp("kk", [0, 2.8, 3.9], "#a0d0e0", 0.09, 6, true);
  b.lamp("kk", [0, 2.8, 9.1], "#a0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#000203", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
