import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山奥の吊り橋（x=-2〜2, z=0〜14）。橋の板 ita、ロープ rope、案内の看板 annai2、谷底の覗き窓 tani、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a3a");
  const wall = b.mat("#6a6a52");
  const ceil = b.mat("#28281c");
  b.room("tr", [0, 0, 7.0], 4, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a06"), { locked: true, interactive: false });
  b.register("ita", b.box("ita", [1.6, 0.1, 2.0], [0, 0.05, 3], b.mat("#8a7048")));
  b.register("rope", b.box("rope", [0.1, 1.0, 4.0], [1.9, 0.5, 5], b.mat("#a08858")));
  b.register("annai2", b.box("annai2", [0.8, 0.5, 0.05], [-1.8, 1.4, 8], b.mat("#704c28")));
  b.register("tani", b.box("tani", [1.0, 0.05, 1.0], [0, 0.03, 10], b.mat("#101010")));
  b.sign("tr-s", ["吊り橋", "渡り板　四十枚"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#704c28", fg: "#f0f0d0" });
  b.lamp("tr", [0, 3.4, 4.2], "#f0f0c0", 0.09, 6, true);
  b.lamp("tr", [0, 3.4, 9.799999999999999], "#f0f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tabibito", [0.4, 0, 11.6], { ...fig, cloth: "#606040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tabibito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
