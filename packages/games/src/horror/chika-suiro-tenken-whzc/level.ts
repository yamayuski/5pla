import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 街の下の古い地下水路の点検口と、足場（x=-3〜3, z=0〜12）。水位計 suii, 点検ボート boat, 壁の落書き rakugaki, 非常灯 hijoutou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c3836");
  const wall = b.mat("#404c4a");
  const ceil = b.mat("#141c1a");
  b.room("cs", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020606"), { locked: true, interactive: false });
  b.register("suii", b.box("suii", [0.2, 1.6, 0.2], [-2.6, 0.8, 3], b.mat("#c0c0c0")));
  b.register("boat", b.box("boat", [1.2, 0.5, 2.2], [2.0, 0.25, 5], b.mat("#e0a030")));
  b.register("rakugaki", b.box("rakugaki", [1.6, 1.0, 0.05], [-1.2, 1.6, 9.9], b.mat("#586050")));
  b.register("hijoutou", b.box("hijoutou", [0.3, 0.2, 0.1], [2.6, 2.3, 8], b.mat("#40d040")));
  b.sign("cs-s", ["点検口", "水路　点検　水位　三十センチ"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#203430", fg: "#e0fff8" });
  b.lamp("cs", [0, 2.5999999999999996, 3.5999999999999996], "#90e8d8", 0.09, 6, true);
  b.lamp("cs", [0, 2.5999999999999996, 8.399999999999999], "#90e8d8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chika-kodomo", [1.6, 0, 9.6], { ...fig, cloth: "#101820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chika-kodomo2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
