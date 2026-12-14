import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 工事現場の仮囲いの外側（x=-3〜3, z=0〜14）。仮囲いの覗き窓 mado, 工事看板 kanban, カラーコーン cone, 資材 shizai, 現場の入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#7a7a70");
  const ceil = b.mat("#3a3a34");
  b.room("ky", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("mado", b.box("mado", [0.6, 0.4, 0.1], [0, 1.5, 13.8], b.mat("#101418")));
  b.register("kanban", b.box("kanban", [1.4, 1.0, 0.1], [-2.2, 1.2, 4], b.mat("#d8c020")));
  b.register("cone", b.box("cone", [0.3, 0.6, 0.3], [2.0, 0.3, 6], b.mat("#e06020")));
  b.register("shizai", b.box("shizai", [1.6, 0.6, 1.0], [2.2, 0.3, 10], b.mat("#8a8a80")));
  b.sign("ky-s", ["工事現場", "工事期間　完成予定　（今夜）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#504830", fg: "#f8f0c0" });
  b.lamp("ky", [0, 3.4, 4.2], "#f0e8b0", 0.09, 6, true);
  b.lamp("ky", [0, 3.4, 9.799999999999999], "#f0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ky-hito", [0.0, 0, 12.0], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ky-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
