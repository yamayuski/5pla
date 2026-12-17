import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の体育館用具倉庫（x=-4〜4, z=0〜14）。跳び箱 tobibako, マット mat, ボールかご ball, 白線引き shirosen, 体育館への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a60");
  const wall = b.mat("#9a8a70");
  const ceil = b.mat("#4a3a28");
  b.room("tk", [0, 0, 7.0], 8, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 8, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("tobibako", b.box("tobibako", [1.2, 1.6, 0.8], [-2.5, 0.8, 5], b.mat("#a06030")));
  b.register("mat", b.box("mat", [2.0, 0.4, 1.0], [2.5, 0.2, 8], b.mat("#3060a0")));
  b.register("ball", b.box("ball", [0.8, 0.8, 0.8], [-3, 0.4, 10], b.mat("#c0c0a0")));
  b.register("shirosen", b.box("shirosen", [0.4, 0.4, 0.4], [3, 0.2, 4], b.mat("#e0e0e0")));
  b.sign("tk-s", ["用具倉庫", "体育祭　前日　（用具の　数量確認）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#2060a0", fg: "#f0f8ff" });
  b.lamp("tk", [0, 3.4, 4.2], "#f0e8c0", 0.09, 6, true);
  b.lamp("tk", [0, 3.4, 9.799999999999999], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 12.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
