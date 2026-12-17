import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 製氷工場の貯氷庫（x=-3〜3, z=0〜12）。氷柱 hyouchu, 製氷機 seihyou, 温度計 ondo, 搬出台車 daisha2, 防寒扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a0c0d0");
  const wall = b.mat("#b0d0e0");
  const ceil = b.mat("#506070");
  b.room("kr", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010304"), { locked: true, interactive: false });
  b.register("hyouchu", b.box("hyouchu", [0.7, 2.4, 0.7], [-2.2, 1.2, 3.0], b.mat("#c0e0f0")));
  b.register("seihyou", b.box("seihyou", [1.6, 1.6, 1.0], [2.2, 0.8, 5.0], b.mat("#808890")));
  b.register("ondo", b.box("ondo", [0.3, 0.4, 0.1], [-2.8, 1.5, 7.5], b.mat("#e0e0a0")));
  b.register("daisha2", b.box("daisha2", [0.8, 0.8, 1.2], [2.0, 0.4, 9.0], b.mat("#7090a0")));
  b.sign("kr-s", ["貯氷庫", "庫内温度　零下十八度"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#2060a0", fg: "#e8f8ff" });
  b.lamp("kr", [0, 3.1999999999999997, 3.5999999999999996], "#d0f0ff", 0.09, 6, true);
  b.lamp("kr", [0, 3.1999999999999997, 8.399999999999999], "#d0f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#02060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
