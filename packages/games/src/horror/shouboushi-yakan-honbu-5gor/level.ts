import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 消防署の待機室（x=-3〜3, z=0〜11）。指令スピーカー speakerF、防火服 bouka、仮眠ベッド bedF、消防車 shoubou、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a5a50");
  const wall = b.mat("#aa7a6c");
  const ceil = b.mat("#4a2a24");
  b.room("sb", [0, 0, 5.5], 6, 11, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#14080a"), { locked: true, interactive: false });
  b.register("speakerF", b.box("speakerF", [0.4, 0.4, 0.2], [-2.8, 2.0, 3], b.mat("#303030")));
  b.register("bouka", b.box("bouka", [0.6, 1.6, 0.3], [2.7, 0.8, 4], b.mat("#d09020")));
  b.register("bedF", b.box("bedF", [1.0, 0.4, 2.0], [-2.2, 0.2, 6.5], b.mat("#608090")));
  b.register("shoubou", b.box("shoubou", [1.8, 1.8, 3.0], [1.8, 0.9, 8.5], b.mat("#c02020")));
  b.sign("sb-s", ["消防署", "出動待機中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#c02020", fg: "#ffffff" });
  b.lamp("sb", [0, 2.8, 3.3], "#ffe0c0", 0.09, 6, true);
  b.lamp("sb", [0, 2.8, 7.699999999999999], "#ffe0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("taiin", [-0.6, 0, 9.4], { ...fig, cloth: "#403028", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("taiin2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
