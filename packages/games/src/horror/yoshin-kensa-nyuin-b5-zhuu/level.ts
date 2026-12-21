import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の田園の畦道（x=-3〜3, z=0〜18）。鉄塔の脚 tettou, 案内板 annai, 田んぼの水口 mizuguchi, 古い軽トラ truck, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#404a30");
  const wall = b.mat("#4a5438");
  const ceil = b.mat("#10141c");
  b.room("ys", [0, 0, 9.0], 6, 18, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("tettou", b.box("tettou", [0.8, 3.8, 0.8], [2.4, 1.9, 4], b.mat("#808888")));
  b.register("annai", b.box("annai", [0.6, 0.4, 0.05], [-2.0, 1.0, 8], b.mat("#d0d0b0")));
  b.register("mizuguchi", b.box("mizuguchi", [0.4, 0.2, 0.4], [2.0, 0.1, 11], b.mat("#3a5a6a")));
  b.register("truck", b.box("truck", [1.4, 1.0, 2.4], [-2.0, 0.5, 14], b.mat("#6a7a5a")));
  b.sign("ys-s", ["畦道", "この先　立入注意　（高圧線）"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#303828", fg: "#e0f0c0" });
  b.lamp("ys", [0, 3.8, 5.3999999999999995], "#c8d8f0", 0.09, 6, true);
  b.lamp("ys", [0, 3.8, 12.6], "#c8d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ys-hito", [0.0, 0, 16.0], { ...fig, cloth: "#0a0c10", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ys-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
