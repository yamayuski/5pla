import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** みかん選果場（x=-3〜3, z=0〜10）。ベルトコンベア belt2、検品台 kenpin2、コンテナ kontena、操作盤 sousa3、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706c58");
  const wall = b.mat("#908c78");
  const ceil = b.mat("#585440");
  b.room("sk", [0, 0, 5.0], 6, 10, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#201e18"), { locked: true, interactive: false });
  b.register("belt2", b.box("belt2", [0.8, 0.8, 5], [0, 0.4, 5], b.mat("#404440")));
  b.register("kenpin2", b.box("kenpin2", [1.2, 0.9, 0.6], [-2.2, 0.45, 3], b.mat("#c0b898")));
  b.register("kontena", b.box("kontena", [1.0, 0.8, 1.0], [2.2, 0.4, 6], b.mat("#d08020")));
  b.register("sousa3", b.box("sousa3", [0.6, 1.2, 0.4], [-2.6, 0.6, 8], b.mat("#406040")));
  b.sign("sk-s", ["選果場", "不良品は　即除去"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#d07020", fg: "#ffffff" });
  b.lamp("sk", [0, 2.8, 3.0], "#f0e8b0", 0.09, 6, true);
  b.lamp("sk", [0, 2.8, 7.0], "#f0e8b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sagyoin3", [2.0, 0, 8.4], { ...fig, cloth: "#c0b878", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sagyoin4", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
