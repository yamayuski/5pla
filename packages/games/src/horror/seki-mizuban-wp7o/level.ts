import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 堰の管理小屋（x=-3〜3, z=0〜11）。操作レバー lever, 水位計 suii2, 警報サイレン siren, 懐中電灯棚 dentou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485458");
  const wall = b.mat("#607074");
  const ceil = b.mat("#222c30");
  b.room("sm2", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060a0c"), { locked: true, interactive: false });
  b.register("lever", b.box("lever", [0.3, 1.2, 0.3], [-2.5, 0.6, 3], b.mat("#c04030")));
  b.register("suii2", b.box("suii2", [0.3, 1.8, 0.1], [2.8, 0.9, 4.5], b.mat("#d0d0c0")));
  b.register("siren", b.box("siren", [0.4, 0.4, 0.4], [-2.6, 2.2, 7], b.mat("#c0a020")));
  b.register("dentou", b.box("dentou", [0.5, 0.8, 0.3], [2.5, 0.4, 8.5], b.mat("#505050")));
  b.sign("sm2-s", ["管理小屋", "増水　警戒水位"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#304858", fg: "#e0f4ff" });
  b.lamp("sm2", [0, 2.5, 3.3], "#a8d8e8", 0.09, 6, true);
  b.lamp("sm2", [0, 2.5, 7.699999999999999], "#a8d8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nagare-hito", [1.6, 0, 8.4], { ...fig, cloth: "#202c30", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nagare-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
