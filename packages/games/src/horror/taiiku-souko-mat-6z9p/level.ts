import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の学校の体育倉庫（x=-3〜3, z=0〜11）。マット mat, 跳び箱 tobibako, 白線引き shiroline, 得点板 tokuten, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a50");
  const wall = b.mat("#7a7a5c");
  const ceil = b.mat("#2a2a1c");
  b.room("tk", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080806"), { locked: true, interactive: false });
  b.register("mat", b.box("mat", [0.8, 0.8, 1.8], [-2.2, 0.4, 3.5], b.mat("#4060a0")));
  b.register("tobibako", b.box("tobibako", [0.9, 1.1, 0.7], [2.2, 0.55, 5.2], b.mat("#a08050")));
  b.register("shiroline", b.box("shiroline", [0.4, 0.6, 0.3], [-2.5, 0.3, 7.5], b.mat("#d0d0d0")));
  b.register("tokuten", b.box("tokuten", [0.7, 0.5, 0.1], [2.8, 1.8, 9.5], b.mat("#c0b070")));
  b.sign("tk-s", ["体育倉庫", "用具　数量確認"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#383820", fg: "#f8f8d8" });
  b.lamp("tk", [0, 2.5999999999999996, 3.3], "#e8e8c0", 0.09, 6, true);
  b.lamp("tk", [0, 2.5999999999999996, 7.699999999999999], "#e8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taiiku-hito", [-1.6, 0, 8.8], { ...fig, cloth: "#181810", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taiiku-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
