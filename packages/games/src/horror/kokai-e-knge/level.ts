import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の漁船の甲板と機関室（x=-2〜2, z=0〜11）。エンジン engine, 網 ami, 無線機 musen, 魚倉 gyoso, 桟橋への板 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a6068");
  const wall = b.mat("#3a4048");
  const ceil = b.mat("#04080c");
  b.room("kg", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000204"), { locked: true, interactive: false });
  b.register("engine", b.box("engine", [1.2, 1.0, 1.8], [-1.2, 0.5, 2.8], b.mat("#406070")));
  b.register("ami", b.box("ami", [1.4, 0.5, 1.4], [1.2, 0.25, 4.8], b.mat("#5a7a5a")));
  b.register("musen", b.box("musen", [0.6, 0.5, 0.3], [-1.6, 1.2, 7.0], b.mat("#505058")));
  b.register("gyoso", b.box("gyoso", [1.6, 0.2, 1.2], [1.0, 0.1, 8.6], b.mat("#8a8a80")));
  b.sign("kg-s", ["機関室", "出港　前　点検　一名　乗船"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#04080c", fg: "#ffd890" });
  b.lamp("kg", [0, 2.5999999999999996, 3.3], "#ffd890", 0.09, 6, true);
  b.lamp("kg", [0, 2.5999999999999996, 7.699999999999999], "#ffd890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 9.4], { ...fig, cloth: "#010204", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
