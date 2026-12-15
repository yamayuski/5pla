import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** マンションのゴミ集積所（x=-2.5〜2.5, z=0〜10）。ゴミ箱 gomibako, 分別表 bunbetsu, 資源回収棚 shigen, 鉄扉 tetsu, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6058");
  const wall = b.mat("#6a7068");
  const ceil = b.mat("#2a2e2a");
  b.room("gs", [0, 0, 5.0], 5, 10, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("gomibako", b.box("gomibako", [1.2, 1.1, 0.8], [-1.6, 0.55, 3], b.mat("#406040")));
  b.register("bunbetsu", b.box("bunbetsu", [0.9, 0.6, 0.05], [2.4, 1.5, 5], b.mat("#e8e0c0")));
  b.register("shigen", b.box("shigen", [1.4, 1.4, 0.5], [-2.1, 0.7, 6.5], b.mat("#606860")));
  b.register("tetsu", b.box("tetsu", [1.0, 2.0, 0.2], [1.8, 1.0, 8.5], b.mat("#4a4e4a")));
  b.sign("gs-s", ["集積所", "ゴミ出しは　当日朝　八時まで"], [0.9, 0.45], [0, 2.3, 9.9], Math.PI, { bg: "#3a483a", fg: "#d8f0d0" });
  b.lamp("gs", [0, 2.4, 3.0], "#d8f0c0", 0.09, 6, true);
  b.lamp("gs", [0, 2.4, 7.0], "#d8f0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("gs-hito", [0.0, 0, 8.8], { ...fig, cloth: "#050805", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("gs-hito2", [0, 0, 9.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
