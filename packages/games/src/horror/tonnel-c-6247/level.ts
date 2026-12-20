import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山岳トンネルの掘削現場（x=-2.5〜2.5, z=0〜14）。切羽 kiriba, 削岩機 sakugan, 資材 shizai, 非常電話 denwa, 坑口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6660");
  const wall = b.mat("#4a4640");
  const ceil = b.mat("#0a0806");
  b.room("tn", [0, 0, 7.0], 5, 14, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("kiriba", b.box("kiriba", [4.0, 3.0, 0.4], [0, 1.5, 13.4], b.mat("#585048")));
  b.register("sakugan", b.box("sakugan", [0.6, 0.6, 1.8], [-1.6, 0.3, 9.0], b.mat("#d0a030")));
  b.register("shizai", b.box("shizai", [1.2, 0.8, 1.0], [1.6, 0.4, 6.0], b.mat("#807868")));
  b.register("denwa", b.box("denwa", [0.4, 0.6, 0.3], [-2.3, 1.3, 3.0], b.mat("#c03020")));
  b.sign("tn-s", ["掘削現場", "発破　予定　なし　作業員　以外　立入禁止"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#0a0806", fg: "#ffd890" });
  b.lamp("tn", [0, 3.1999999999999997, 4.2], "#ffd890", 0.09, 6, true);
  b.lamp("tn", [0, 3.1999999999999997, 9.799999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tn-hito", [0.0, 0, 12.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tn-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
