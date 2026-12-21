import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 写真館の暗室（x=-2〜2, z=0〜9）。現像バット batto、引き伸ばし機 hikinobashi、干した写真 shashin5、安全灯 anzento、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a1c18");
  const wall = b.mat("#4c2420");
  const ceil = b.mat("#2c1410");
  b.room("an", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#100606"), { locked: true, interactive: false });
  b.register("batto", b.box("batto", [0.9, 0.12, 0.6], [0, 0.9, 3.5], b.mat("#401818")));
  b.register("hikinobashi", b.box("hikinobashi", [0.5, 1.2, 0.5], [-1.6, 0.6, 5], b.mat("#282020")));
  b.register("shashin5", b.box("shashin5", [1.6, 0.35, 0.03], [1.0, 1.7, 8.8], b.mat("#d8c8b0")));
  b.register("anzento", b.cylinder("anzento", 0.08, 0.2, [1.7, 2.1, 6], b.mat("#c01010")));
  b.sign("an-s", ["現像中", "ドアを開けないで"], [0.7, 0.35], [0, 2.0, 8.9], Math.PI, { bg: "#200808", fg: "#ff6060" });
  b.lamp("an", [0, 2.2, 3], "#ff3020", 0.12, 5, true);
  b.lamp("an", [0, 2.2, 6.5], "#e02818", 0.1, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kazoku", [-1.4, 0, 7.6], { ...fig, cloth: "#201010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kao", [0, 0, 8.2], { ...fig, cloth: "#080202", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
