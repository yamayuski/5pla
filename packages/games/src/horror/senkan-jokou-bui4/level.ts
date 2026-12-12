import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 巡視艇の甲板（x=-3〜3, z=0〜16）。点呼板 tenko, 救命浮環 fukan, 艦橋の扉 kyoukyo, 錨巻き機 ikari, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#38444c");
  const wall = b.mat("#566470");
  const ceil = b.mat("#1c242c");
  b.room("sj2", [0, 0, 8.0], 6, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("tenko", b.box("tenko", [0.6, 0.8, 0.1], [-2.7, 1.4, 3], b.mat("#d0d0c0")));
  b.register("fukan", b.box("fukan", [0.7, 0.7, 0.2], [2.7, 1.4, 5], b.mat("#d03018")));
  b.register("kyoukyo", b.box("kyoukyo", [1.0, 2.0, 0.2], [-2.7, 1.0, 9], b.mat("#404c54")));
  b.register("ikari", b.box("ikari", [1.2, 0.8, 1.0], [2.2, 0.4, 12], b.mat("#303434")));
  b.sign("sj2-s", ["甲板", "総員　十四名"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#203038", fg: "#d8f0ff" });
  b.lamp("sj2", [0, 3.1999999999999997, 4.8], "#a8d0e8", 0.09, 6, true);
  b.lamp("sj2", [0, 3.1999999999999997, 11.2], "#a8d0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kanpan-hito", [1.6, 0, 13.5], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kanpan-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
