import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧校舎の西階段（x=-2〜2, z=0〜10）。踊り場の鏡 kagami9、段数の札 dansuu、備品の山 bihin、非常灯 hijoutou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#505850");
  const wall = b.mat("#707870");
  const ceil = b.mat("#384038");
  b.room("bm", [0, 0, 5.0], 4, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#101410"), { locked: true, interactive: false });
  b.register("kagami9", b.box("kagami9", [1.2, 1.6, 0.05], [0, 1.4, 9.8], b.mat("#a0b0b8")));
  b.register("dansuu", b.box("dansuu", [0.5, 0.3, 0.05], [1.8, 1.4, 3], b.mat("#e8e0c8")));
  b.register("bihin", b.box("bihin", [1.0, 1.0, 0.8], [-1.5, 0.5, 5.5], b.mat("#706050")));
  b.register("hijoutou", b.box("hijoutou", [0.5, 0.3, 0.1], [1.8, 2.5, 7], b.mat("#20c040")));
  b.sign("bm-s", ["西階段", "老朽化のため　立入禁止"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d03020", fg: "#ffffff" });
  b.lamp("bm", [0, 2.8, 3.0], "#d0e0c8", 0.09, 6, true);
  b.lamp("bm", [0, 2.8, 7.0], "#d0e0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("seito", [1.2, 0, 8.4], { ...fig, cloth: "#404858", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("seito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
