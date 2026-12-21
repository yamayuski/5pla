import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地の坂道と中庭（x=-2〜2, z=0〜16）。手押し車 oshi, 街灯 gaitou, 掲示板 keiji, ベンチ benchi, 棟の入口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585860");
  const wall = b.mat("#40404a");
  const ceil = b.mat("#101018");
  b.room("ho", [0, 0, 8.0], 4, 16, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020206"), { locked: true, interactive: false });
  b.register("oshi", b.box("oshi", [0.6, 0.9, 0.5], [0.0, 0.45, 5], b.mat("#a08060")));
  b.register("gaitou", b.box("gaitou", [0.2, 3.5, 0.2], [-1.7, 1.75, 8], b.mat("#505050")));
  b.register("keiji", b.box("keiji", [0.8, 1.0, 0.1], [1.9, 1.4, 10], b.mat("#d0b070")));
  b.register("benchi", b.box("benchi", [1.4, 0.5, 0.5], [-1.4, 0.25, 12], b.mat("#6a5a48")));
  b.sign("ho-s", ["団地", "夜間　お静かに　　車輪の音　ご注意ください"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#405060", fg: "#f0f8ff" });
  b.lamp("ho", [0, 3.8, 4.8], "#ffd890", 0.09, 6, true);
  b.lamp("ho", [0, 3.8, 11.2], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ho-hito", [0.0, 0, 14.6], { ...fig, cloth: "#06060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ho-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
