import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地の、物置小屋（x=-3〜3, z=0〜11）。回覧板 kairan, 表札 hyousatsu, 傘立て kasa, 郵便受け post, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a5a52");
  const wall = b.mat("#6a6a62");
  const ceil = b.mat("#22221e");
  b.room("kr", [0, 0, 5.5], 6, 11, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060606"), { locked: true, interactive: false });
  b.register("kairan", b.box("kairan", [0.4, 0.05, 0.3], [-1.8, 0.9, 3], b.mat("#c0a050")));
  b.register("hyousatsu", b.box("hyousatsu", [0.4, 0.2, 0.05], [2.9, 1.4, 4.8], b.mat("#d8d0b0")));
  b.register("kasa", b.box("kasa", [0.4, 0.8, 0.4], [-2.4, 0.4, 7], b.mat("#404860")));
  b.register("post", b.box("post", [0.4, 0.5, 0.3], [2.4, 1.1, 8.8], b.mat("#703030")));
  b.sign("kr-s", ["物置", "町内会　回覧　十二月号"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383830", fg: "#f4f4e0" });
  b.lamp("kr", [0, 2.3, 3.3], "#e0e0c8", 0.09, 6, true);
  b.lamp("kr", [0, 2.3, 7.699999999999999], "#e0e0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kairan-hito", [-1.6, 0, 8.2], { ...fig, cloth: "#12120c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kairan-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
