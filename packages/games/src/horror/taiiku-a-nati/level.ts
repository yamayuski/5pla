import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の体育倉庫（x=-2〜2, z=0〜10）。跳び箱 tobibako, マット mat, ボールかご kago, 白線引き shirosen, 鉄扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8a74");
  const wall = b.mat("#6a6a58");
  const ceil = b.mat("#262620");
  b.room("tk", [0, 0, 5.0], 4, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020201"), { locked: true, interactive: false });
  b.register("tobibako", b.box("tobibako", [1.0, 1.0, 0.8], [-1.3, 0.5, 2.6], b.mat("#8a6a3a")));
  b.register("mat", b.box("mat", [1.8, 0.4, 1.0], [1.0, 0.2, 4.6], b.mat("#4a6a8a")));
  b.register("kago", b.box("kago", [0.7, 0.8, 0.7], [-1.4, 0.4, 6.4], b.mat("#a0a090")));
  b.register("shirosen", b.box("shirosen", [0.5, 0.3, 0.4], [1.5, 0.15, 8.2], b.mat("#e0e0e0")));
  b.sign("tk-s", ["体育倉庫", "使用後は　元の場所へ　戻すこと"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#262620", fg: "#e8e8c0" });
  b.lamp("tk", [0, 2.5999999999999996, 3.0], "#e8e8c0", 0.09, 6, true);
  b.lamp("tk", [0, 2.5999999999999996, 7.0], "#e8e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tk-hito", [0.0, 0, 8.6], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tk-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
