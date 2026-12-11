import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 商店街の放送室（x=-2.5〜2.5, z=0〜10）。放送卓 hosotaku、原稿 genko、マイク mic3、ガラス窓 mado9、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4038");
  const wall = b.mat("#6a5c50");
  const ceil = b.mat("#3a322c");
  b.room("sh", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181410"), { locked: true, interactive: false });
  b.register("hosotaku", b.box("hosotaku", [1.6, 0.9, 0.7], [0, 0.45, 4.5], b.mat("#504840")));
  b.register("genko", b.box("genko", [0.4, 0.03, 0.3], [0.3, 0.92, 4.4], b.mat("#e8e0c8")));
  b.register("mic3", b.cylinder("mic3", 0.05, 0.3, [-0.5, 1.05, 4.5], b.mat("#202020")));
  b.register("mado9", b.box("mado9", [1.8, 1.0, 0.05], [0, 1.6, 9.8], b.mat("#304050")));
  b.sign("sh-s", ["ON AIR", "商店街協同組合"], [0.8, 0.4], [0, 2.3, 9.9], Math.PI, { bg: "#a01010", fg: "#ffe0e0" });
  b.lamp("sh", [0, 2.4, 3], "#e8d8b0", 0.1, 5, true);
  b.lamp("sh", [0, 2.4, 7], "#e0d0a8", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("maigo", [1.6, 0, 8.6], { ...fig, cloth: "#c8b870", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haha3", [0, 0, 9.2], { ...fig, cloth: "#181010", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
