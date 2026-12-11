import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 学童保育室（x=-3〜3, z=0〜10）。お迎え表 omukae、ランドセル棚 randoseru、おやつの皿 oyatsu、本棚 hondana、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8c7c5c");
  const wall = b.mat("#b8a47c");
  const ceil = b.mat("#6c5c3c");
  b.room("gy", [0, 0, 5.0], 6, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#2c2010"), { locked: true, interactive: false });
  b.register("omukae", b.box("omukae", [1.2, 0.9, 0.05], [0, 1.5, 9.8], b.mat("#e8e0c0")));
  b.register("randoseru", b.box("randoseru", [1.8, 0.8, 0.4], [-2.2, 0.4, 4], b.mat("#a02020")));
  b.register("oyatsu", b.box("oyatsu", [1.6, 0.7, 0.8], [2.0, 0.35, 5], b.mat("#d0b070")));
  b.register("hondana", b.box("hondana", [1.4, 1.2, 0.4], [-2.2, 0.6, 7.5], b.mat("#907040")));
  b.sign("gy-s", ["学童保育室", "お迎えは　玄関で"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#e0a030", fg: "#201000" });
  b.lamp("gy", [0, 2.4, 3.0], "#f8d890", 0.09, 6, true);
  b.lamp("gy", [0, 2.4, 7.0], "#f8d890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kodomo5", [1.6, 0, 8.4], { ...fig, cloth: "#a09080", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kodomo6", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
