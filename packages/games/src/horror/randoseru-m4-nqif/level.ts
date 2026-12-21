import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 住宅街の通学路（x=-2〜2, z=0〜16）。ミラー mirror, 横断歩道 oudan, 旗 hata, 電柱 denchu, 角の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0a8a0");
  const wall = b.mat("#b0b8b0");
  const ceil = b.mat("#505850");
  b.room("rd", [0, 0, 8.0], 4, 16, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040504"), { locked: true, interactive: false });
  b.register("mirror", b.box("mirror", [0.1, 0.8, 0.8], [-1.9, 2.0, 3], b.mat("#a0b0c0")));
  b.register("oudan", b.box("oudan", [3.0, 0.02, 1.8], [0, 0.01, 6.5], b.mat("#e0e0e0")));
  b.register("hata", b.box("hata", [0.1, 1.6, 0.1], [1.8, 0.8, 9], b.mat("#e0c020")));
  b.register("denchu", b.box("denchu", [0.3, 3.0, 0.3], [-1.8, 1.5, 12], b.mat("#605040")));
  b.sign("rd-s", ["通学路", "通学路　子ども注意"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#c0a020", fg: "#202020" });
  b.lamp("rd", [0, 2.8, 4.8], "#f0f8e0", 0.09, 6, true);
  b.lamp("rd", [0, 2.8, 11.2], "#f0f8e0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("rd-hito", [0.0, 0, 14.6], { ...fig, cloth: "#06080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("rd-hito2", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
