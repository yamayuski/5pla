import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 児童館の工作室（x=-3.5〜3.5, z=0〜11）。工作机 tsukue, 絵の壁 ekabe, 粘土棚 nendo, 水道 suido, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#c8b878");
  const wall = b.mat("#d8c888");
  const ceil = b.mat("#6a5a38");
  b.room("jk", [0, 0, 5.5], 7, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050403"), { locked: true, interactive: false });
  b.register("tsukue", b.box("tsukue", [1.6, 0.7, 0.8], [-2, 0.35, 3], b.mat("#c09860")));
  b.register("ekabe", b.box("ekabe", [1.8, 1.0, 0.05], [3.4, 1.4, 5], b.mat("#e8e0c0")));
  b.register("nendo", b.box("nendo", [0.8, 1.2, 0.4], [-3.2, 0.6, 7], b.mat("#a87858")));
  b.register("suido", b.box("suido", [0.8, 0.9, 0.5], [2.8, 0.45, 9], b.mat("#a0a8b0")));
  b.sign("jk-s", ["工作室", "きょうの　さくひん　かたづけ　わすれずに"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c09030", fg: "#fff8d0" });
  b.lamp("jk", [0, 2.4, 3.3], "#ffe8a0", 0.09, 6, true);
  b.lamp("jk", [0, 2.4, 7.699999999999999], "#ffe8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("jk-hito", [0.0, 0, 9.6], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("jk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
