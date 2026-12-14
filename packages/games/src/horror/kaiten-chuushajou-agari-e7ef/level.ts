import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 繁華街の機械式立体駐車場の操作室（x=-3〜3, z=0〜12）。操作盤 panel, パレット pallet, 鍵箱 kagibako, 監視モニター monitor, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a50");
  const wall = b.mat("#5a5a62");
  const ceil = b.mat("#1a1a1e");
  b.room("cj", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060608"), { locked: true, interactive: false });
  b.register("panel", b.box("panel", [0.8, 1.0, 0.3], [-2.3, 0.9, 3], b.mat("#606870")));
  b.register("pallet", b.box("pallet", [1.6, 0.2, 2.4], [1.8, 0.1, 5.5], b.mat("#808890")));
  b.register("kagibako", b.box("kagibako", [0.5, 0.5, 0.2], [-2.8, 1.3, 8.5], b.mat("#505858")));
  b.register("monitor", b.box("monitor", [0.5, 0.4, 0.2], [2.6, 1.4, 10], b.mat("#202830")));
  b.sign("cj-s", ["操作室", "収容台数　三十　空き　一"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#242430", fg: "#e8e8ff" });
  b.lamp("cj", [0, 3.0, 3.5999999999999996], "#e0e0ff", 0.09, 6, true);
  b.lamp("cj", [0, 3.0, 8.399999999999999], "#e0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("chuusha-hito", [-1.7, 0, 9.4], { ...fig, cloth: "#0c0c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("chuusha-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
