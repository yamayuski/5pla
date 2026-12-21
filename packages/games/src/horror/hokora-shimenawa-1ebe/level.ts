import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜の田舎道と祠（x=-3〜3, z=0〜14）。祠 hokora, 注連縄 shimenawa, 石の道祖神 dosojin, 街灯 gaito, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#2a3028");
  const wall = b.mat("#3c443a");
  const ceil = b.mat("#1a201a");
  b.room("hm", [0, 0, 7.0], 6, 14, 3.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("hokora", b.box("hokora", [1.0, 1.2, 0.8], [-2.0, 0.6, 4], b.mat("#6a5a40")));
  b.register("shimenawa", b.box("shimenawa", [1.4, 0.1, 0.1], [-2.0, 1.4, 3.5], b.mat("#c8b880")));
  b.register("dosojin", b.box("dosojin", [0.5, 0.9, 0.4], [2.3, 0.45, 7], b.mat("#8a8a80")));
  b.register("gaito", b.box("gaito", [0.2, 3.0, 0.2], [2.6, 1.5, 10], b.mat("#505050")));
  b.sign("hm-s", ["田舎道", "この先　集落　一キロ"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#4a6a3a", fg: "#ffffff" });
  b.lamp("hm", [0, 3.4, 4.2], "#b8d0a8", 0.09, 6, true);
  b.lamp("hm", [0, 3.4, 9.799999999999999], "#b8d0a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("miko", [1.6, 0, 11.0], { ...fig, cloth: "#e0d8d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("miko2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
