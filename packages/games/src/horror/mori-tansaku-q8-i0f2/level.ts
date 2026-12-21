import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 森の観察路（x=-2〜2, z=0〜18）。番号札 fuda, 木製ベンチ bench, 野鳥の巣箱 subako, 案内板 annai, 出口の木戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3a28");
  const wall = b.mat("#3a4a38");
  const ceil = b.mat("#0a1408");
  b.room("mt", [0, 0, 9.0], 4, 18, 6.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 6.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("fuda", b.box("fuda", [0.1, 1.0, 0.1], [-1.5, 0.5, 3], b.mat("#907040")));
  b.register("bench", b.box("bench", [1.4, 0.5, 0.4], [1.5, 0.25, 7], b.mat("#6a4a28")));
  b.register("subako", b.box("subako", [0.4, 0.5, 0.4], [-1.5, 2.0, 11], b.mat("#8a6a38")));
  b.register("annai", b.box("annai", [1.0, 0.8, 0.1], [1.5, 1.2, 15], b.mat("#a09070")));
  b.sign("mt-s", ["観察路", "自然観察路　夜間は　立入禁止"], [0.9, 0.45], [0, 2.3, 17.9], Math.PI, { bg: "#304020", fg: "#d0ffc0" });
  b.lamp("mt", [0, 5.8, 5.3999999999999995], "#c0ffb0", 0.09, 6, true);
  b.lamp("mt", [0, 5.8, 12.6], "#c0ffb0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mt-hito", [0.0, 0, 16.6], { ...fig, cloth: "#04080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mt-hito2", [0, 0, 17.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
