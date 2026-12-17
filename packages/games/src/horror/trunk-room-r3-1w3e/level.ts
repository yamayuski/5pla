import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 屋内型トランクルームの通路（x=-2〜2, z=0〜12）。区画扉 kukaku, ダンボール danbo, 台車 daisha, 防犯カメラ camera, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#9a9a98");
  const wall = b.mat("#707070");
  const ceil = b.mat("#b0b0b0");
  b.room("tr", [0, 0, 6.0], 4, 12, 2.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("kukaku", b.box("kukaku", [0.1, 1.8, 1.2], [-1.9, 0.9, 3.5], b.mat("#607890")));
  b.register("danbo", b.box("danbo", [0.8, 0.7, 0.8], [1.4, 0.35, 5], b.mat("#b08850")));
  b.register("daisha", b.box("daisha", [0.6, 0.9, 0.9], [-1.2, 0.45, 7.5], b.mat("#303030")));
  b.register("camera", b.box("camera", [0.2, 0.2, 0.3], [1.5, 2.2, 9], b.mat("#101010")));
  b.sign("tr-s", ["通路", "区画番号　十三　契約者：　　　"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304050", fg: "#e8f0ff" });
  b.lamp("tr", [0, 2.1999999999999997, 3.5999999999999996], "#e8f0ff", 0.09, 6, true);
  b.lamp("tr", [0, 2.1999999999999997, 8.399999999999999], "#e8f0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tr-hito", [0.0, 0, 10.6], { ...fig, cloth: "#0a0a0e", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
