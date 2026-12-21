import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 村役場の保管庫（x=-3〜3, z=0〜12）。戸籍簿棚 koseki2、廃棄リスト list、閲覧机 etsuran、金庫 kinko2、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c3c34");
  const wall = b.mat("#8a8878");
  const ceil = b.mat("#6a6858");
  b.room("yb", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#282820"), { locked: true, interactive: false });
  b.register("koseki2", b.box("koseki2", [1.8, 2.0, 0.5], [-2.6, 1.0, 5], b.mat("#6a5a40")));
  b.register("list", b.box("list", [0.5, 0.05, 0.4], [1.0, 0.85, 4], b.mat("#e8e8d8")));
  b.register("etsuran", b.box("etsuran", [1.6, 0.8, 0.9], [1.0, 0.4, 4], b.mat("#785838")));
  b.register("kinko2", b.box("kinko2", [0.9, 1.2, 0.8], [2.4, 0.6, 9], b.mat("#383c40")));
  b.sign("yb-s", ["戸籍簿", "廃棄予定"], [0.8, 0.4], [0, 2.3, 11.9], Math.PI, { bg: "#181810", fg: "#e0d8a8" });
  b.lamp("yb", [0, 2.5, 4], "#e8e0c8", 0.15, 6, true);
  b.lamp("yb", [0, 2.5, 9], "#e0d8c0", 0.13, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokuin2", [2.0, 0, 7], { ...fig, cloth: "#383830", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kosekisha", [0, 0, 11.0], { ...fig, cloth: "#201c18", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
