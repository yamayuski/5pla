import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 城跡の石垣と曲輪（x=-3〜3, z=0〜14）。石垣 ishigaki, 測量杭 kui, 井戸 ido, 案内板 annai, 登城口の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706860");
  const wall = b.mat("#403830");
  const ceil = b.mat("#04060a");
  b.room("sr", [0, 0, 7.0], 6, 14, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("ishigaki", b.box("ishigaki", [2.4, 2.0, 0.8], [-2.0, 1.0, 3.0], b.mat("#5a5850")));
  b.register("kui", b.box("kui", [0.15, 1.2, 0.15], [2.0, 0.6, 5.0], b.mat("#c08030")));
  b.register("ido", b.box("ido", [1.2, 0.8, 1.2], [-1.6, 0.4, 8.4], b.mat("#4a4840")));
  b.register("annai", b.box("annai", [1.0, 1.2, 0.1], [2.2, 1.2, 10.4], b.mat("#8a7a50")));
  b.sign("sr-s", ["曲輪", "石垣　の　石　数　三百　十二　個"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#04060a", fg: "#c0d0e8" });
  b.lamp("sr", [0, 5.8, 4.2], "#c0d0e8", 0.09, 6, true);
  b.lamp("sr", [0, 5.8, 9.799999999999999], "#c0d0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sr-hito", [0.0, 0, 12.0], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sr-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
