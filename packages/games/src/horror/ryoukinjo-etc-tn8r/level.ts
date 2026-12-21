import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 料金所の事務所（x=-3〜3, z=0〜12）。料金表示板 hyouji, ゲート操作盤 gatepanel, 通過記録 kiroku, 防犯モニター monitor3, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#586058");
  const wall = b.mat("#707870");
  const ceil = b.mat("#282e28");
  b.room("rj", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060806"), { locked: true, interactive: false });
  b.register("hyouji", b.box("hyouji", [0.9, 0.5, 0.1], [-2.8, 1.6, 3], b.mat("#102010")));
  b.register("gatepanel", b.box("gatepanel", [0.9, 0.9, 0.5], [2.3, 0.45, 4.5], b.mat("#405040")));
  b.register("kiroku", b.box("kiroku", [0.4, 0.05, 0.3], [-2.4, 0.95, 8], b.mat("#d8d0b8")));
  b.register("monitor3", b.box("monitor3", [0.9, 0.6, 0.1], [2.8, 1.6, 9.5], b.mat("#101818")));
  b.sign("rj-s", ["事務所", "通行　無人　深夜帯"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304030", fg: "#e8ffe8" });
  b.lamp("rj", [0, 2.5, 3.5999999999999996], "#d0f0d0", 0.09, 6, true);
  b.lamp("rj", [0, 2.5, 8.399999999999999], "#d0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ryoukin-hito", [1.5, 0, 9.0], { ...fig, cloth: "#10181a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ryoukin-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
