import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の事務所のコピー室（x=-2〜2, z=0〜9）。複合機 copy, 用紙トレイ tray, シュレッダー shred, 掲示板 keiji, 廊下への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#80808a");
  const wall = b.mat("#666670");
  const ceil = b.mat("#2c2c34");
  b.room("fk", [0, 0, 4.5], 4, 9, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("copy", b.box("copy", [1.0, 1.1, 0.7], [-1.0, 0.55, 2.8], b.mat("#7a7a82")));
  b.register("tray", b.box("tray", [0.5, 0.3, 0.4], [1.4, 0.8, 4.5], b.mat("#a0a0a8")));
  b.register("shred", b.box("shred", [0.6, 0.7, 0.4], [-1.4, 0.35, 6.5], b.mat("#404048")));
  b.register("keiji", b.box("keiji", [0.9, 0.6, 0.1], [1.2, 1.5, 8.9], b.mat("#c8c8c0")));
  b.sign("fk-s", ["コピー室", "部外秘　コピー　禁止"], [0.9, 0.45], [0, 2.3, 8.9], Math.PI, { bg: "#2c2c34", fg: "#e8f0ff" });
  b.lamp("fk", [0, 2.4, 2.6999999999999997], "#e8f0ff", 0.09, 6, true);
  b.lamp("fk", [0, 2.4, 6.3], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("fk-hito", [0.0, 0, 7.4], { ...fig, cloth: "#060608", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("fk-hito2", [0, 0, 8.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
