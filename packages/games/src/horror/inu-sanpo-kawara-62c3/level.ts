import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 河川敷の橋脚下の休憩所（x=-3〜3, z=0〜12）。リード lead, ベンチ bench, 街灯 gaitou, ゴミ箱 gomibako, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a5248");
  const wall = b.mat("#5a6258");
  const ceil = b.mat("#1c2220");
  b.room("is", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040806"), { locked: true, interactive: false });
  b.register("lead", b.box("lead", [0.1, 0.1, 0.8], [-2.0, 0.3, 3], b.mat("#c04040")));
  b.register("bench", b.box("bench", [1.2, 0.5, 0.4], [2.3, 0.25, 5.2], b.mat("#706858")));
  b.register("gaitou", b.box("gaitou", [0.15, 2.2, 0.15], [-2.6, 1.1, 7.5], b.mat("#505850")));
  b.register("gomibako", b.box("gomibako", [0.5, 0.7, 0.5], [2.4, 0.35, 9.5], b.mat("#406048")));
  b.sign("is-s", ["橋脚下", "河川敷　夜間通行注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2c3830", fg: "#e0f0e8" });
  b.lamp("is", [0, 2.5999999999999996, 3.5999999999999996], "#c0d8c8", 0.09, 6, true);
  b.lamp("is", [0, 2.5999999999999996, 8.399999999999999], "#c0d8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sanpo-hito", [-1.6, 0, 9.6], { ...fig, cloth: "#0e1410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sanpo-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
