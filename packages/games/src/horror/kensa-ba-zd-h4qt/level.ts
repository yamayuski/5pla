import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 車検場の検査ライン（x=-2.5〜2.5, z=0〜14）。検査用ローラー roller, 排ガス測定器 haigas, ヘッドライトテスター tester, 受付窓口 madoguchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a7a78");
  const wall = b.mat("#8a8a88");
  const ceil = b.mat("#3a3a38");
  b.room("kb", [0, 0, 7.0], 5, 14, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010102"), { locked: true, interactive: false });
  b.register("roller", b.box("roller", [1.6, 0.2, 1.2], [0.0, 0.1, 3.0], b.mat("#404040")));
  b.register("haigas", b.box("haigas", [0.6, 1.4, 0.5], [-2.0, 0.7, 6.0], b.mat("#c0c040")));
  b.register("tester", b.box("tester", [0.7, 1.2, 0.5], [2.0, 0.6, 8.5], b.mat("#305080")));
  b.register("madoguchi", b.box("madoguchi", [1.6, 1.0, 0.3], [-1.8, 0.5, 11.0], b.mat("#a0a098")));
  b.sign("kb-s", ["検査ライン", "合格　不合格　（検査員の指示に従ってください）"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#306030", fg: "#f0fff0" });
  b.lamp("kb", [0, 3.8, 4.2], "#f0f0e0", 0.09, 6, true);
  b.lamp("kb", [0, 3.8, 9.799999999999999], "#f0f0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kb-hito", [0.0, 0, 12.4], { ...fig, cloth: "#04040a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kb-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
