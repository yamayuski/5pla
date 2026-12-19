import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜のガソリンスタンドのキャノピー下（x=-3〜3, z=0〜12）。給油機 kyuyu, 洗車機 senshaki, 事務所の窓 jimusho, 点検口の蓋 tenken, 国道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8e90");
  const wall = b.mat("#6a6e70");
  const ceil = b.mat("#101418");
  b.room("ny", [0, 0, 6.0], 6, 12, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010204"), { locked: true, interactive: false });
  b.register("kyuyu", b.box("kyuyu", [0.5, 1.6, 0.4], [-1.6, 0.8, 3.0], b.mat("#c03020")));
  b.register("senshaki", b.box("senshaki", [1.2, 2.0, 1.6], [2.2, 1.0, 5.2], b.mat("#606870")));
  b.register("jimusho", b.box("jimusho", [1.6, 1.0, 0.1], [-2.0, 1.4, 7.8], b.mat("#a0b0b8")));
  b.register("tenken", b.box("tenken", [0.8, 0.05, 0.8], [1.4, 0.03, 9.2], b.mat("#505050")));
  b.sign("ny-s", ["給油所", "火気厳禁　エンジン停止　静電気除去"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#101418", fg: "#e8ffd8" });
  b.lamp("ny", [0, 3.4, 3.5999999999999996], "#e8ffd8", 0.09, 6, true);
  b.lamp("ny", [0, 3.4, 8.399999999999999], "#e8ffd8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ny-hito", [0.0, 0, 10.6], { ...fig, cloth: "#020306", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ny-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
