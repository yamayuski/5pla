import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 予備校の自習室（x=-3〜3, z=0〜11）。自習席 seki, 隣席のノート note, 時計 tokei, 自販機 jihanki, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a098");
  const wall = b.mat("#6a6a64");
  const ceil = b.mat("#08080a");
  b.room("yb", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("seki", b.box("seki", [1.6, 0.8, 0.8], [-2.0, 0.4, 2.4], b.mat("#8a8a80")));
  b.register("note", b.box("note", [0.5, 0.1, 0.4], [-1.0, 0.85, 2.4], b.mat("#f0f0e8")));
  b.register("tokei", b.box("tokei", [0.6, 0.6, 0.1], [2.6, 2.2, 5.6], b.mat("#e8e8e0")));
  b.register("jihanki", b.box("jihanki", [0.9, 1.8, 0.7], [2.4, 0.9, 8.6], b.mat("#3060a0")));
  b.sign("yb-s", ["自習室", "試験前日　完全下校　２２時"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#08080a", fg: "#f0f0e0" });
  b.lamp("yb", [0, 2.5999999999999996, 3.3], "#f0f0e0", 0.09, 6, true);
  b.lamp("yb", [0, 2.5999999999999996, 7.699999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yb-hito", [0.0, 0, 9.4], { ...fig, cloth: "#020202", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yb-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
