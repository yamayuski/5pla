import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 写真館の暗室（x=-2〜2, z=0〜9）。現像バット bat, 引き伸ばし機 hikinobashi, 干された写真 shashin, 赤色灯 akaTou, 扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a2020");
  const wall = b.mat("#5a2828");
  const ceil = b.mat("#200808");
  b.room("ss", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030101"), { locked: true, interactive: false });
  b.register("bat", b.box("bat", [0.8, 0.2, 0.5], [-1.0, 0.9, 2.5], b.mat("#303030")));
  b.register("hikinobashi", b.box("hikinobashi", [0.5, 1.2, 0.5], [1.4, 0.6, 4], b.mat("#404040")));
  b.register("shashin", b.box("shashin", [1.2, 0.5, 0.05], [-1.0, 1.6, 6.5], b.mat("#d0d0c0")));
  b.register("akaTou", b.box("akaTou", [0.3, 0.3, 0.3], [1.5, 1.8, 7.5], b.mat("#ff2000")));
  b.sign("ss-s", ["暗室", "現像中　扉を開けないでください"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#601010", fg: "#ff8060" });
  b.lamp("ss", [0, 2.4, 2.6999999999999997], "#ff6040", 0.09, 6, true);
  b.lamp("ss", [0, 2.4, 6.3], "#ff6040", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [0.0, 0, 7.6], { ...fig, cloth: "#100404", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
