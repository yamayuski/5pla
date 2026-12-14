import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山頂の観測所の室内（x=-2.5〜2.5, z=0〜10）。記録簿 kiroku, 風速計の表示 fuusoku, 無線機 musen, 窓 mado, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a8c84");
  const wall = b.mat("#9a9c94");
  const ceil = b.mat("#4a4c44");
  b.room("ks", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040404"), { locked: true, interactive: false });
  b.register("kiroku", b.box("kiroku", [0.5, 0.05, 0.35], [-1.5, 0.9, 2.5], b.mat("#e8e0c8")));
  b.register("fuusoku", b.box("fuusoku", [0.6, 0.4, 0.1], [2.4, 1.8, 4.5], b.mat("#202820")));
  b.register("musen", b.box("musen", [0.5, 0.4, 0.3], [-2.2, 1.0, 7], b.mat("#505850")));
  b.register("mado", b.box("mado", [1.4, 1.2, 0.05], [0, 1.7, 9.9], b.mat("#101822")));
  b.sign("ks-s", ["観測室", "無人観測所　夜間の立入は　点検員のみ"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#505248", fg: "#f0f0d8" });
  b.lamp("ks", [0, 2.4, 3.0], "#f0e8c8", 0.09, 6, true);
  b.lamp("ks", [0, 2.4, 7.0], "#f0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ks-hito", [0.0, 0, 8.8], { ...fig, cloth: "#0a0a08", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ks-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
