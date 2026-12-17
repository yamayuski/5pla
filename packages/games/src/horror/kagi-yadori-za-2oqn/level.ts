import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古いアパートの共用廊下（x=-1.5〜1.5, z=0〜14）。工具鞄 koguba, 郵便受け post, 消火器 shoukaki, 玄関灯 genkan, 開かずの扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8068");
  const wall = b.mat("#9a9078");
  const ceil = b.mat("#3a3428");
  b.room("ky", [0, 0, 7.0], 3, 14, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 3, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("koguba", b.box("koguba", [0.5, 0.3, 0.3], [-1.0, 0.15, 2.5], b.mat("#503010")));
  b.register("post", b.box("post", [0.5, 0.8, 0.2], [1.3, 1.0, 5.0], b.mat("#a08040")));
  b.register("shoukaki", b.box("shoukaki", [0.3, 0.7, 0.3], [-1.2, 0.35, 8.0], b.mat("#c02020")));
  b.register("genkan", b.box("genkan", [0.3, 0.3, 0.2], [1.3, 2.0, 10.5], b.mat("#f0d080")));
  b.sign("ky-s", ["廊下", "二〇三　二〇三　二〇三"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#303030", fg: "#e0e0d0" });
  b.lamp("ky", [0, 2.4, 4.2], "#ffe8b0", 0.09, 6, true);
  b.lamp("ky", [0, 2.4, 9.799999999999999], "#ffe8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 12.4], { ...fig, cloth: "#06040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
