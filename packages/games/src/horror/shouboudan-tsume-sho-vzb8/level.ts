import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地区の消防団詰所（x=-3〜3, z=0〜11）。半鐘 hanshou, 地図 chizu, ホース hose, 当番表 touban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a5048");
  const wall = b.mat("#7a605a");
  const ceil = b.mat("#2a1c18");
  b.room("st", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0604"), { locked: true, interactive: false });
  b.register("hanshou", b.box("hanshou", [0.4, 0.6, 0.4], [-2.2, 1.8, 3], b.mat("#806030")));
  b.register("chizu", b.box("chizu", [1.0, 0.7, 0.05], [2.9, 1.6, 4.8], b.mat("#d8d0b0")));
  b.register("hose", b.box("hose", [0.8, 0.3, 0.8], [-2.2, 0.15, 7], b.mat("#a08040")));
  b.register("touban", b.box("touban", [0.6, 0.4, 0.05], [2.9, 1.6, 8.8], b.mat("#e0dcc0")));
  b.sign("st-s", ["詰所", "消防団　夜警　三番"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#401c18", fg: "#ffe8d0" });
  b.lamp("st", [0, 2.5999999999999996, 3.3], "#ffc090", 0.09, 6, true);
  b.lamp("st", [0, 2.5999999999999996, 7.699999999999999], "#ffc090", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shobo-hito", [1.6, 0, 8.6], { ...fig, cloth: "#1c0c08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shobo-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
