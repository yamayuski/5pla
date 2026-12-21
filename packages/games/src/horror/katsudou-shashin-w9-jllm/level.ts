import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 高校写真部の暗室（x=-2〜2, z=0〜9）。現像バット batto, 引き伸ばし機 hikinobashi, 干してある写真 shashin, 安全灯のスイッチ switch, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2a2a");
  const wall = b.mat("#5a3030");
  const ceil = b.mat("#241414");
  b.room("kt", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060202"), { locked: true, interactive: false });
  b.register("batto", b.box("batto", [0.8, 0.1, 0.5], [-1.3, 0.9, 2.5], b.mat("#303030")));
  b.register("hikinobashi", b.box("hikinobashi", [0.5, 1.2, 0.5], [1.4, 0.6, 4.5], b.mat("#505050")));
  b.register("shashin", b.box("shashin", [1.2, 0.5, 0.02], [-1.9, 1.5, 6.5], b.mat("#d0c8b8")));
  b.register("switch", b.box("switch", [0.1, 0.15, 0.05], [1.9, 1.3, 8], b.mat("#e0e0e0")));
  b.sign("kt-s", ["暗室", "現像中　扉を開けないこと"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#401818", fg: "#ff8070" });
  b.lamp("kt", [0, 2.4, 2.6999999999999997], "#ff5040", 0.09, 6, true);
  b.lamp("kt", [0, 2.4, 6.3], "#ff5040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kt-hito", [0.0, 0, 7.8], { ...fig, cloth: "#080404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kt-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
