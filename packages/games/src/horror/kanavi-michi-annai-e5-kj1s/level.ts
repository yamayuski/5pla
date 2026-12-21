import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の山道を走る自家用車の車内（x=-1〜1, z=0〜5の車内）。カーナビ navi, ハンドル handle, バックミラー mirror, 助手席 josyu, ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#383c40");
  const wall = b.mat("#444a50");
  const ceil = b.mat("#16181c");
  b.room("kn", [0, 0, 2.5], 2.4, 5, 1.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 1.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030405"), { locked: true, interactive: false });
  b.register("navi", b.box("navi", [0.4, 0.25, 0.1], [0.0, 0.9, 3.6], b.mat("#101820")));
  b.register("handle", b.box("handle", [0.4, 0.4, 0.05], [-0.5, 0.7, 3.2], b.mat("#202020")));
  b.register("mirror", b.box("mirror", [0.3, 0.1, 0.05], [0, 1.2, 3.7], b.mat("#a0a8b0")));
  b.register("josyu", b.box("josyu", [0.6, 0.5, 0.6], [0.6, 0.3, 2.5], b.mat("#404048")));
  b.sign("kn-s", ["夜の山道", "目的地まで　500m"], [0.9, 0.45], [0, 2.3, 4.9], Math.PI, { bg: "#0c1824", fg: "#a0e0ff" });
  b.lamp("kn", [0, 1.4000000000000001, 1.5], "#c0e0ff", 0.09, 6, true);
  b.lamp("kn", [0, 1.4000000000000001, 3.5], "#c0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kn-hito", [0.0, 0, 0.8], { ...fig, cloth: "#080a0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kn-hito2", [0, 0, 4.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
