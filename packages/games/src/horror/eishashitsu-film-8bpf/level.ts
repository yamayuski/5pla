import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 名画座の映写室（x=-2〜2, z=0〜9）。映写機 eishaki, フィルム缶 kan, 小窓 komado, 巻き戻し機 makimodo, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2c2024");
  const wall = b.mat("#4c3c40");
  const ceil = b.mat("#382c30");
  b.room("ef", [0, 0, 4.5], 4, 9, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140c10"), { locked: true, interactive: false });
  b.register("eishaki", b.box("eishaki", [0.7, 0.9, 0.5], [-1.5, 0.45, 4], b.mat("#383838")));
  b.register("kan", b.cylinder("kan", 0.3, 0.1, [1.6, 0.8, 3.5], b.mat("#b8b8b0")));
  b.register("komado", b.box("komado", [0.8, 0.4, 0.05], [0, 1.5, 8.85], b.mat("#c8a050")));
  b.register("makimodo", b.box("makimodo", [0.5, 0.4, 0.4], [1.6, 0.9, 6], b.mat("#404848")));
  b.sign("ef-s", ["上映中　入室禁止", "ご観覧ありがとうございました"], [0.8, 0.4], [0, 2.0, 8.9], Math.PI, { bg: "#601820", fg: "#f0e0c0" });
  b.lamp("ef", [0, 2.1, 4], "#e8c8a0", 0.1, 5, true);
  b.lamp("ef", [0, 2.1, 7], "#e0c098", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kyaku4", [1.2, 0, 7.5], { ...fig, cloth: "#302028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("eishashi", [0, 0, 8.0], { ...fig, cloth: "#100808", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
