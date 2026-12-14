import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学校の体育倉庫（x=-3〜3, z=0〜10）。跳び箱 tobibako, マット mat, 玉入れの籠 kago, ボールかご ball, 扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8068");
  const wall = b.mat("#9a9078");
  const ceil = b.mat("#4a4030");
  b.room("tr", [0, 0, 5.0], 6, 10, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040403"), { locked: true, interactive: false });
  b.register("tobibako", b.box("tobibako", [1.0, 1.0, 0.8], [-2.0, 0.5, 3], b.mat("#7a5a38")));
  b.register("mat", b.box("mat", [1.8, 0.4, 1.0], [1.5, 0.2, 5], b.mat("#3a5a8a")));
  b.register("kago", b.box("kago", [0.8, 0.6, 0.8], [-2.4, 0.3, 7], b.mat("#c0a060")));
  b.register("ball", b.box("ball", [0.8, 1.0, 0.6], [2.4, 0.5, 8.5], b.mat("#808078")));
  b.sign("tr-s", ["体育倉庫", "使用後は　数を　確認すること"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#504830", fg: "#f0e8c8" });
  b.lamp("tr", [0, 2.5999999999999996, 3.0], "#f0e8c0", 0.09, 6, true);
  b.lamp("tr", [0, 2.5999999999999996, 7.0], "#f0e8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tr-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tr-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
