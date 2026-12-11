import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 図書館の視聴覚コーナー（x=-3〜3, z=0〜11）。ブース booth12、CDラック cdrack、再生機 player、返却台 henkyaku、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7468");
  const wall = b.mat("#9a9484");
  const ceil = b.mat("#5a5448");
  b.room("sb", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181612"), { locked: true, interactive: false });
  b.register("booth12", b.box("booth12", [1.2, 1.8, 1.0], [-2.2, 0.9, 4], b.mat("#4a5a6a")));
  b.register("cdrack", b.box("cdrack", [0.4, 1.6, 1.6], [2.7, 0.8, 3], b.mat("#6a5a40")));
  b.register("player", b.box("player", [0.5, 0.3, 0.4], [2.3, 0.95, 6.5], b.mat("#303030")));
  b.register("henkyaku", b.box("henkyaku", [1.0, 0.9, 0.5], [-2.3, 0.45, 8.5], b.mat("#8a7a60")));
  b.sign("sb-s", ["視聴覚", "ご利用は閉館三十分前まで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a5a7a", fg: "#ffffff" });
  b.lamp("sb", [0, 2.5999999999999996, 3.3], "#f0e8c8", 0.09, 6, true);
  b.lamp("sb", [0, 2.5999999999999996, 7.699999999999999], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ningyo7", [1.6, 0, 9.2], { ...fig, cloth: "#5a5a60", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ningyo8", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
