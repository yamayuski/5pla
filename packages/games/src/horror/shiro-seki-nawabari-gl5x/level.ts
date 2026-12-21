import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションの管理人室とエントランス（x=-3〜3, z=0〜12）。モニター monitor3, 鍵棚 kagidana, 宅配ボックス takuhai, 郵便受け post3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a8a090");
  const wall = b.mat("#7a7468");
  const ceil = b.mat("#8a8478");
  b.room("mn", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("monitor3", b.box("monitor3", [1.4, 0.8, 0.3], [-2.0, 1.1, 3.5], b.mat("#101820")));
  b.register("kagidana", b.box("kagidana", [1.0, 1.2, 0.2], [2.8, 1.4, 5], b.mat("#6a5030")));
  b.register("takuhai", b.box("takuhai", [0.8, 1.6, 0.6], [-2.4, 0.8, 8], b.mat("#5a6a7a")));
  b.register("post3", b.box("post3", [1.4, 0.8, 0.3], [2.6, 1.2, 8.5], b.mat("#6a7a8a")));
  b.sign("mn-s", ["管理人室", "夜間巡回　一時間おき"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#8a7a5a", fg: "#202020" });
  b.lamp("mn", [0, 2.8, 3.5999999999999996], "#e8e0c0", 0.09, 6, true);
  b.lamp("mn", [0, 2.8, 8.399999999999999], "#e8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nagai", [1.6, 0, 9.8], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nagai2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
