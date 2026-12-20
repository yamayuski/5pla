import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 地下街の通路と案内所（x=-3〜3, z=0〜13）。案内所 annai, スピーカー speaker, ベンチ bench, 噴水 funsui, 階段の防火扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b0a898");
  const wall = b.mat("#706858");
  const ceil = b.mat("#0a0806");
  b.room("sk", [0, 0, 6.5], 6, 13, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010000"), { locked: true, interactive: false });
  b.register("annai", b.box("annai", [1.6, 1.2, 0.8], [-2.0, 0.6, 2.8], b.mat("#a08868")));
  b.register("speaker", b.box("speaker", [0.5, 0.3, 0.3], [0.0, 3.0, 5.0], b.mat("#303030")));
  b.register("bench", b.box("bench", [1.6, 0.5, 0.5], [2.2, 0.25, 6.6], b.mat("#705840")));
  b.register("funsui", b.box("funsui", [1.4, 0.6, 1.4], [-1.8, 0.3, 9.4], b.mat("#8a9090")));
  b.sign("sk-s", ["地下街", "迷子　の　お知らせ　案内所　まで"], [0.9, 0.45], [0, 2.3, 12.9], Math.PI, { bg: "#0a0806", fg: "#fff0d0" });
  b.lamp("sk", [0, 3.0, 3.9], "#fff0d0", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 9.1], "#fff0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 11.4], { ...fig, cloth: "#020100", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 12.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
