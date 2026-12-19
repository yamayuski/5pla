import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** みかん山の斜面と乗り場（x=-3〜3, z=0〜12）。モノレール車両 sharyo, コンテナ kontena, 制御盤 seigyo, 脚立 kyatatsu, 山道への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a48");
  const wall = b.mat("#4e4e34");
  const ceil = b.mat("#141408");
  b.room("mn", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010100"), { locked: true, interactive: false });
  b.register("sharyo", b.box("sharyo", [1.0, 0.5, 1.6], [-2.0, 0.4, 3.0], b.mat("#d09030")));
  b.register("kontena", b.box("kontena", [1.0, 0.5, 0.8], [2.0, 0.25, 5.0], b.mat("#c06020")));
  b.register("seigyo", b.box("seigyo", [0.5, 0.8, 0.3], [-2.2, 1.0, 8.0], b.mat("#505050")));
  b.register("kyatatsu", b.box("kyatatsu", [0.8, 1.6, 0.3], [2.2, 0.8, 10.0], b.mat("#a0a0a0")));
  b.sign("mn-s", ["乗り場", "運搬専用　人は　乗らないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#141408", fg: "#ffe0a0" });
  b.lamp("mn", [0, 3.1999999999999997, 3.5999999999999996], "#ffe0a0", 0.09, 6, true);
  b.lamp("mn", [0, 3.1999999999999997, 8.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mn-hito", [0.0, 0, 10.6], { ...fig, cloth: "#040402", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mn-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
