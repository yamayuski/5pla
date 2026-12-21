import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の公園（x=-3〜3, z=0〜12）。ベンチ benchi2, 街灯 gaitou, 砂場 sunaba, 水飲み場 mizunomi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a2a");
  const wall = b.mat("#3a4a30");
  const ceil = b.mat("#202820");
  b.room("kb", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("benchi2", b.box("benchi2", [1.6, 0.5, 0.6], [-1.8, 0.25, 4], b.mat("#6a5030")));
  b.register("gaitou", b.box("gaitou", [0.2, 3.0, 0.2], [2.6, 1.5, 5], b.mat("#3a3a3a")));
  b.register("sunaba", b.box("sunaba", [1.4, 0.2, 1.4], [-2.0, 0.1, 8], b.mat("#c8b890")));
  b.register("mizunomi", b.box("mizunomi", [0.5, 1.0, 0.5], [2.4, 0.5, 9], b.mat("#8a8a8a")));
  b.sign("kb-s", ["公園", "夜間　立入自粛"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2a5a3a", fg: "#e0e0d0" });
  b.lamp("kb", [0, 3.8, 3.5999999999999996], "#a0c0e0", 0.09, 6, true);
  b.lamp("kb", [0, 3.8, 8.399999999999999], "#a0c0e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tonari", [-1.4, 0, 9.4], { ...fig, cloth: "#2a2a28", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tonari2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
