import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 集合住宅の地下駐輪場（x=-3.5〜3.5, z=0〜14）。自転車ラック rakku, 管理人室の窓 madoguchi, 掲示板 keiji, 配電盤 haiden, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a68");
  const wall = b.mat("#7a7a78");
  const ceil = b.mat("#3a3a38");
  b.room("ci", [0, 0, 7.0], 7, 14, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 7, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030303"), { locked: true, interactive: false });
  b.register("rakku", b.box("rakku", [2.0, 1.0, 0.5], [-2.5, 0.5, 3], b.mat("#505050")));
  b.register("madoguchi", b.box("madoguchi", [1.2, 0.8, 0.1], [3.4, 1.4, 6], b.mat("#202830")));
  b.register("keiji", b.box("keiji", [0.9, 0.6, 0.05], [-3.4, 1.5, 9], b.mat("#c8c0a0")));
  b.register("haiden", b.box("haiden", [0.5, 0.8, 0.3], [3.2, 0.8, 11], b.mat("#707870")));
  b.sign("ci-s", ["地下駐輪場", "廃棄予定　番号札のない　自転車は　撤去します"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#484840", fg: "#e8f0d0" });
  b.lamp("ci", [0, 2.1999999999999997, 4.2], "#d0d8c0", 0.09, 6, true);
  b.lamp("ci", [0, 2.1999999999999997, 9.799999999999999], "#d0d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ci-hito", [0.0, 0, 12.5], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ci-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
