import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋内プール（x=-4〜4, z=0〜14）。監視台 kanshi, 浮き輪 ukiwa, コースロープ rope, 時計 tokei, 更衣室の扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80a0b0");
  const wall = b.mat("#a0c0d0");
  const ceil = b.mat("#305060");
  b.room("pl", [0, 0, 7.0], 8, 14, 4.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 4.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020406"), { locked: true, interactive: false });
  b.register("kanshi", b.box("kanshi", [0.8, 1.8, 0.8], [-3.0, 0.9, 3.0], b.mat("#e0e0e0")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.15, 0.6], [3.0, 0.1, 6.0], b.mat("#e04040")));
  b.register("rope", b.box("rope", [0.1, 0.1, 5.0], [0.0, 0.1, 8.0], b.mat("#f0f0f0")));
  b.register("tokei", b.box("tokei", [0.5, 0.5, 0.05], [3.9, 2.8, 10.5], b.mat("#303030")));
  b.sign("pl-s", ["遊泳", "遊泳中の　飛び込み　禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2060a0", fg: "#ffffff" });
  b.lamp("pl", [0, 4.0, 4.2], "#c0e8ff", 0.09, 6, true);
  b.lamp("pl", [0, 4.0, 9.799999999999999], "#c0e8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pl-hito", [0.0, 0, 12.4], { ...fig, cloth: "#020a10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pl-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
