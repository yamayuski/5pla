import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 雨の夜の国道を走る車内（x=-1〜1, z=0〜5）。運転席 unten, バックミラー mirror, ワイパー wiper, 助手席の女の荷物 nimotsu, ドア exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303438");
  const wall = b.mat("#3c4044");
  const ceil = b.mat("#14181c");
  b.room("hh", [0, 0, 2.5], 2.4, 5, 1.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 2.4, 1.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020304"), { locked: true, interactive: false });
  b.register("unten", b.box("unten", [0.6, 0.5, 0.6], [-0.5, 0.25, 3.2], b.mat("#303038")));
  b.register("mirror", b.box("mirror", [0.3, 0.1, 0.05], [0, 1.2, 3.7], b.mat("#a0a8b0")));
  b.register("wiper", b.box("wiper", [0.8, 0.05, 0.05], [0, 0.9, 4.0], b.mat("#101010")));
  b.register("nimotsu", b.box("nimotsu", [0.4, 0.3, 0.3], [0.6, 0.3, 1.2], b.mat("#802020")));
  b.sign("hh-s", ["雨の国道", "自宅まで　あと　12km"], [0.9, 0.45], [0, 2.3, 4.9], Math.PI, { bg: "#101820", fg: "#c0e0ff" });
  b.lamp("hh", [0, 1.4000000000000001, 1.5], "#c0d0e0", 0.09, 6, true);
  b.lamp("hh", [0, 1.4000000000000001, 3.5], "#c0d0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hh-hito", [0.6, 0, 2.4], { ...fig, cloth: "#e8e8f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hh-hito2", [0, 0, 4.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
