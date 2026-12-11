import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 五重塔の一階（x=-2.5〜2.5, z=0〜10）。心柱 shinbashira、階段 kaidan6、拝観記帳 kichou、仏像の厨子 zushi、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a3820");
  const wall = b.mat("#6a5030");
  const ceil = b.mat("#382814");
  b.room("gj", [0, 0, 5.0], 5, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#140c04"), { locked: true, interactive: false });
  b.register("shinbashira", b.cylinder("shinbashira", 0.4, 3.0, [0, 1.5, 5.5], b.mat("#503418")));
  b.register("kaidan6", b.box("kaidan6", [1.0, 1.4, 0.4], [-2.0, 0.7, 7], b.mat("#604020")));
  b.register("kichou", b.box("kichou", [0.4, 0.04, 0.3], [1.8, 0.8, 3.5], b.mat("#e8e0c8")));
  b.register("zushi", b.box("zushi", [1.0, 1.4, 0.5], [0, 0.9, 9.6], b.mat("#c8a030")));
  b.sign("gj-s", ["夜間特別拝観", "最終日　撮影禁止"], [0.8, 0.4], [0, 2.4, 9.9], Math.PI, { bg: "#201408", fg: "#e8c870" });
  b.lamp("gj", [0, 2.6, 3], "#e8b868", 0.1, 5, true);
  b.lamp("gj", [0, 2.6, 7], "#e0b060", 0.08, 5, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("haikansha", [1.9, 0, 8.4], { ...fig, cloth: "#302418", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("butsuzo", [0, 0, 9.2], { ...fig, cloth: "#c8a030", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
