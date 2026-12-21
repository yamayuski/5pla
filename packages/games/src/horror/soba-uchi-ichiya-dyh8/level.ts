import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 蕎麦屋の厨房（x=-3〜3, z=0〜11）。打ち台 uchidai, 延べ棒 nobebou, 蕎麦切り包丁 houchou, 茹で釜 yudegama, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7060");
  const wall = b.mat("#8a8070");
  const ceil = b.mat("#3a342a");
  b.room("sb", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0806"), { locked: true, interactive: false });
  b.register("uchidai", b.box("uchidai", [1.8, 0.9, 1.0], [-1.6, 0.45, 3.5], b.mat("#c8b080")));
  b.register("nobebou", b.box("nobebou", [1.2, 0.1, 0.1], [-1.6, 1.0, 3.5], b.mat("#a08050")));
  b.register("houchou", b.box("houchou", [0.5, 0.05, 0.2], [2.6, 0.95, 5], b.mat("#c0c0c0")));
  b.register("yudegama", b.box("yudegama", [1.0, 0.9, 1.0], [2.4, 0.45, 8], b.mat("#707070")));
  b.sign("sb-s", ["蕎麦屋", "年越し蕎麦　仕込み中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#584830", fg: "#fff0d8" });
  b.lamp("sb", [0, 2.5999999999999996, 3.3], "#fff0d0", 0.09, 6, true);
  b.lamp("sb", [0, 2.5999999999999996, 7.699999999999999], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("soba-hito", [1.6, 0, 9.2], { ...fig, cloth: "#d8d0c0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("soba-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
