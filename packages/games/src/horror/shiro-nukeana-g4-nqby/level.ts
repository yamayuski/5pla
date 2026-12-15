import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 城跡の石垣と抜け穴（x=-3〜3, z=0〜15）。草履 zori, 石灯籠 toro, 井戸 ido, 案内板 annai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6048");
  const wall = b.mat("#4a5038");
  const ceil = b.mat("#242a1c");
  b.room("sk", [0, 0, 7.5], 6, 15, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("zori", b.box("zori", [1.0, 0.1, 0.6], [-1.8, 0.05, 3], b.mat("#907850")));
  b.register("toro", b.box("toro", [0.5, 1.4, 0.5], [2.2, 0.7, 6], b.mat("#808078")));
  b.register("ido", b.box("ido", [1.0, 0.6, 1.0], [-1.5, 0.3, 9], b.mat("#585850")));
  b.register("annai", b.box("annai", [1.0, 1.1, 0.08], [2.6, 1.3, 11], b.mat("#a09060")));
  b.sign("sk-s", ["城跡", "抜け穴　史跡保存のため　立入禁止"], [0.9, 0.45], [0, 2.3, 14.9], Math.PI, { bg: "#303820", fg: "#e0f0c0" });
  b.lamp("sk", [0, 3.0, 4.5], "#c8d8a0", 0.09, 6, true);
  b.lamp("sk", [0, 3.0, 10.5], "#c8d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 13.4], { ...fig, cloth: "#060806", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 14.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
