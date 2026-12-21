import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 新聞販売所の仕分け場（x=-3〜3, z=0〜12）。新聞の束 shinbun, 配達順路表 junro, 自転車 jitensha, 郵便受けの見本 yuubin2, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585860");
  const wall = b.mat("#6c6c74");
  const ceil = b.mat("#2a2a30");
  b.room("sh", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080c"), { locked: true, interactive: false });
  b.register("shinbun", b.box("shinbun", [0.8, 0.6, 0.6], [-2.3, 0.3, 3], b.mat("#d8d4c0")));
  b.register("junro", b.box("junro", [0.9, 0.7, 0.05], [2.8, 1.5, 4.5], b.mat("#e0dcc8")));
  b.register("jitensha", b.box("jitensha", [0.4, 1.0, 1.6], [-2.4, 0.5, 8], b.mat("#404850")));
  b.register("yuubin2", b.box("yuubin2", [0.4, 0.4, 0.3], [2.6, 1.0, 9.5], b.mat("#a03030")));
  b.sign("sh-s", ["仕分け場", "朝刊　配達　午前三時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505860", fg: "#f8f8e8" });
  b.lamp("sh", [0, 2.5999999999999996, 3.5999999999999996], "#e8e8d0", 0.09, 6, true);
  b.lamp("sh", [0, 2.5999999999999996, 8.399999999999999], "#e8e8d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haitatsu-hito", [1.6, 0, 9.6], { ...fig, cloth: "#181c20", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("haitatsu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
