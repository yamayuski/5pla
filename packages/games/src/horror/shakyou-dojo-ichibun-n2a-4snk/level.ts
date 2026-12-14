import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 寺の写経道場（x=-3〜3, z=0〜11）。文机 tsukue, 硯 suzuri, お手本 tehon, 行灯 andon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5a40");
  const wall = b.mat("#7a6a50");
  const ceil = b.mat("#201810");
  b.room("sy", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.4, 0.4, 0.7], [0, 0.2, 3], b.mat("#503820")));
  b.register("suzuri", b.box("suzuri", [0.3, 0.05, 0.2], [0.6, 0.45, 3], b.mat("#101010")));
  b.register("tehon", b.box("tehon", [0.5, 0.02, 0.7], [-0.5, 0.43, 3], b.mat("#f0e8d0")));
  b.register("andon", b.box("andon", [0.4, 1.0, 0.4], [2.4, 0.5, 7], b.mat("#e8c890")));
  b.sign("sy-s", ["道場", "写経　一巻　写し終えるまで"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#40301c", fg: "#ffe8c0" });
  b.lamp("sy", [0, 2.8, 3.3], "#ffc880", 0.09, 6, true);
  b.lamp("sy", [0, 2.8, 7.699999999999999], "#ffc880", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sy-hito", [0.0, 0, 8.5], { ...fig, cloth: "#0c0804", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sy-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
