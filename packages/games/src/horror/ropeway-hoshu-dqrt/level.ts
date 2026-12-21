import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** スキー場のリフト小屋（x=-2.5〜2.5, z=0〜10）。運転盤 unten、運転記録 kiroku6、監視窓 kanshi-mado、無線機 musen13、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6c7478");
  const wall = b.mat("#8c969a");
  const ceil = b.mat("#50585c");
  b.room("rw", [0, 0, 5.0], 5, 10, 2.5, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.5, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#181c20"), { locked: true, interactive: false });
  b.register("unten", b.box("unten", [1.2, 1.0, 0.5], [-1.5, 0.5, 3.5], b.mat("#506068")));
  b.register("kiroku6", b.box("kiroku6", [0.5, 0.04, 0.4], [1.8, 0.95, 3], b.mat("#e8e8e0")));
  b.register("kanshi-mado", b.box("kanshi-mado", [2.6, 1.0, 0.1], [0, 1.6, 9.8], b.mat("#203848")));
  b.register("musen13", b.box("musen13", [0.4, 0.3, 0.2], [2.2, 1.2, 6], b.mat("#303030")));
  b.sign("rw-s", ["リフト小屋", "営業終了　最終便は　16時"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#2070c0", fg: "#ffffff" });
  b.lamp("rw", [0, 2.3, 3.0], "#e0f0f8", 0.09, 6, true);
  b.lamp("rw", [0, 2.3, 7.0], "#e0f0f8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sukiyaa", [1.6, 0, 8.4], { ...fig, cloth: "#c04040", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sukiyaa2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
