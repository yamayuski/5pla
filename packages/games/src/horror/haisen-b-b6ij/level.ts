import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 打ち捨てられた漁船の船倉と通路（x=-2〜2, z=0〜11）。浮き bui, 錆びた網 ami, 生簀の蓋 isu, 古い無線機 musen, 甲板への梯子 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a48");
  const wall = b.mat("#2a3836");
  const ceil = b.mat("#0e1614");
  b.room("hs", [0, 0, 5.5], 4, 11, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000202"), { locked: true, interactive: false });
  b.register("bui", b.box("bui", [0.4, 0.4, 0.4], [-1.4, 0.2, 3.0], b.mat("#c04030")));
  b.register("ami", b.box("ami", [1.4, 0.5, 1.0], [1.0, 0.25, 5.0], b.mat("#506050")));
  b.register("isu", b.box("isu", [1.4, 0.2, 1.2], [-0.8, 0.1, 7.5], b.mat("#4a3a20")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.3], [1.6, 1.0, 9.2], b.mat("#505050")));
  b.sign("hs-s", ["船倉", "入るな　この船は　もう　戻らない"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#0e1614", fg: "#a0c8b8" });
  b.lamp("hs", [0, 2.1999999999999997, 3.3], "#a0c8b8", 0.09, 6, true);
  b.lamp("hs", [0, 2.1999999999999997, 7.699999999999999], "#a0c8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hs-hito", [0.0, 0, 9.8], { ...fig, cloth: "#030504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hs-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
