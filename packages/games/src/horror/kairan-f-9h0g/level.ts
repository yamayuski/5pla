import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の路地と玄関前（x=-2〜2, z=0〜12）。回覧板 kairan, 郵便受け post, 自転車 jitensha, 街灯 gaitou, 隣家の門 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#707068");
  const wall = b.mat("#4a4a44");
  const ceil = b.mat("#08080c");
  b.room("kb", [0, 0, 6.0], 4, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000004"), { locked: true, interactive: false });
  b.register("kairan", b.box("kairan", [0.6, 0.1, 0.4], [-1.2, 0.9, 2.2], b.mat("#d0b060")));
  b.register("post", b.box("post", [0.5, 1.0, 0.4], [1.6, 0.9, 4.4], b.mat("#404850")));
  b.register("jitensha", b.box("jitensha", [0.2, 0.9, 1.6], [-1.7, 0.45, 6.8], b.mat("#505050")));
  b.register("gaitou", b.box("gaitou", [0.2, 3.0, 0.2], [1.7, 1.5, 9.0], b.mat("#303030")));
  b.sign("kb-s", ["路地", "回覧板　お願いします"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#08080c", fg: "#e0d890" });
  b.lamp("kb", [0, 3.0, 3.5999999999999996], "#e0d890", 0.09, 6, true);
  b.lamp("kb", [0, 3.0, 8.399999999999999], "#e0d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 10.4], { ...fig, cloth: "#020204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
