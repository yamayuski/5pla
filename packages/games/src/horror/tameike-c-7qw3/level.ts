import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 溜め池の堤とポンプ小屋（x=-3〜3, z=0〜14）。排水ポンプ pump, 水門ハンドル handle, 取水塔 tower, 長靴 nagagutsu, 小屋の戸 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#788068");
  const wall = b.mat("#485038");
  const ceil = b.mat("#04080a");
  b.room("tm", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000302"), { locked: true, interactive: false });
  b.register("pump", b.box("pump", [1.4, 1.0, 1.0], [-2.0, 0.5, 2.8], b.mat("#406040")));
  b.register("handle", b.box("handle", [0.5, 1.0, 0.5], [2.2, 0.5, 5.0], b.mat("#804020")));
  b.register("tower", b.box("tower", [1.0, 2.6, 1.0], [-2.2, 1.3, 8.0], b.mat("#707868")));
  b.register("nagagutsu", b.box("nagagutsu", [0.6, 0.5, 0.4], [2.0, 0.25, 10.2], b.mat("#202020")));
  b.sign("tm-s", ["ポンプ小屋", "排水　中　池　の　底　に　は　近づく　な"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#04080a", fg: "#c0e0c0" });
  b.lamp("tm", [0, 2.8, 4.2], "#c0e0c0", 0.09, 6, true);
  b.lamp("tm", [0, 2.8, 9.799999999999999], "#c0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tm-hito", [0.0, 0, 12.2], { ...fig, cloth: "#000201", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tm-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
