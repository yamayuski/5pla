import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 印刷工場のライン（x=-3〜3, z=0〜12）。輪転機 rinten, 刷り上がりの山 suri, インク缶 inku, 制御盤 seigyo, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#605850");
  const wall = b.mat("#706860");
  const ceil = b.mat("#302820");
  b.room("in", [0, 0, 6.0], 6, 12, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020202"), { locked: true, interactive: false });
  b.register("rinten", b.box("rinten", [1.6, 2.0, 2.0], [-1.8, 1.0, 3.5], b.mat("#505860")));
  b.register("suri", b.box("suri", [1.0, 0.8, 0.8], [2.2, 0.4, 5.0], b.mat("#e0e0d0")));
  b.register("inku", b.box("inku", [0.5, 0.6, 0.5], [-2.4, 0.3, 8.0], b.mat("#201810")));
  b.register("seigyo", b.box("seigyo", [0.8, 1.4, 0.3], [2.5, 0.7, 9.5], b.mat("#406040")));
  b.sign("in-s", ["印刷工場", "夜勤　刷了　明朝　六時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#303840", fg: "#f0f0e0" });
  b.lamp("in", [0, 3.1999999999999997, 3.5999999999999996], "#e0d8c0", 0.09, 6, true);
  b.lamp("in", [0, 3.1999999999999997, 8.399999999999999], "#e0d8c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("in-hito", [0.0, 0, 10.4], { ...fig, cloth: "#08080a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("in-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
