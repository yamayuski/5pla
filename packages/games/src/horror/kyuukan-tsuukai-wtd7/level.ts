import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小学校の給食室（x=-3〜3, z=0〜11）。寸胴鍋 sundou、調理台 chouri、食器かご kago、献立表 kondate、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8d0c8");
  const wall = b.mat("#e8f0e8");
  const ceil = b.mat("#98a098");
  b.room("kk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#242c24"), { locked: true, interactive: false });
  b.register("sundou", b.box("sundou", [1.0, 0.9, 1.0], [-2.0, 0.45, 3.5], b.mat("#a0a8a8")));
  b.register("chouri", b.box("chouri", [2.4, 0.9, 0.8], [1.5, 0.45, 5], b.mat("#c0c8c8")));
  b.register("kago", b.box("kago", [0.8, 0.6, 0.6], [-2.4, 0.3, 7.5], b.mat("#808888")));
  b.register("kondate", b.box("kondate", [0.8, 0.6, 0.05], [2.9, 1.6, 8], b.mat("#f0f0e0")));
  b.sign("kk-s", ["給食室", "本日の献立　　月　日"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#608050", fg: "#ffffff" });
  b.lamp("kk", [0, 2.5999999999999996, 3.3], "#f0fff0", 0.09, 6, true);
  b.lamp("kk", [0, 2.5999999999999996, 7.699999999999999], "#f0fff0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chourishi", [1.0, 0, 8.6], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chourishi2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
