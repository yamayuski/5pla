import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 文楽の楽屋（x=-3〜3, z=0〜12）。桐箱 kiribako, 首の棚 kashira, 鏡台 kyoudai, 衣装掛け isho, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5a3c38");
  const wall = b.mat("#704c44");
  const ceil = b.mat("#2c1c18");
  b.room("bk", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0606"), { locked: true, interactive: false });
  b.register("kiribako", b.box("kiribako", [0.7, 0.4, 0.5], [-2.3, 0.2, 3], b.mat("#6a4830")));
  b.register("kashira", b.box("kashira", [0.5, 1.8, 2.0], [2.7, 0.9, 5.5], b.mat("#4a3020")));
  b.register("kyoudai", b.box("kyoudai", [1.0, 0.9, 0.4], [-2.2, 0.45, 8], b.mat("#503828")));
  b.register("isho", b.box("isho", [0.3, 1.8, 1.4], [2.6, 0.9, 9.5], b.mat("#802030")));
  b.sign("bk-s", ["楽屋", "公演　終演　二十二時"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#603030", fg: "#ffe8d8" });
  b.lamp("bk", [0, 2.6999999999999997, 3.5999999999999996], "#ffc0a0", 0.09, 6, true);
  b.lamp("bk", [0, 2.6999999999999997, 8.399999999999999], "#ffc0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kubinashi", [-1.6, 0, 9.8], { ...fig, cloth: "#201010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kubinashi2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
