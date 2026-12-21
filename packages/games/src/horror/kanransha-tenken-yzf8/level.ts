import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 観覧車の乗り場（x=-3〜3, z=0〜10）。操作盤 sousa4、ゴンドラ gondola、点検表 tenken3、非常ベル hijoubell、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3c4a6a");
  const wall = b.mat("#5a6a8a");
  const ceil = b.mat("#28344c");
  b.room("kr", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#10141c"), { locked: true, interactive: false });
  b.register("sousa4", b.box("sousa4", [0.8, 1.2, 0.5], [-2.4, 0.6, 3], b.mat("#406080")));
  b.register("gondola", b.box("gondola", [1.4, 1.6, 1.4], [2.0, 0.8, 5.5], b.mat("#d04040")));
  b.register("tenken3", b.box("tenken3", [0.4, 0.04, 0.3], [-2.5, 1.05, 5], b.mat("#e8e8d8")));
  b.register("hijoubell", b.box("hijoubell", [0.3, 0.3, 0.2], [-2.7, 1.5, 8], b.mat("#c02020")));
  b.sign("kr-s", ["観覧車", "ただいま　点検中"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e0c030", fg: "#202020" });
  b.lamp("kr", [0, 2.8, 3.0], "#a0c0f0", 0.09, 6, true);
  b.lamp("kr", [0, 2.8, 7.0], "#a0c0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku", [1.6, 0, 8.2], { ...fig, cloth: "#a0c0e0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kyaku2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
