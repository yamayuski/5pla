import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 漁港の海苔加工小屋（x=-3〜3, z=0〜12）。乾燥機 kansoki, 海苔の簀 su, 計量台 hakari, 氷の箱 koori, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7a8a88");
  const wall = b.mat("#8a9a98");
  const ceil = b.mat("#3a4644");
  b.room("nr", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030505"), { locked: true, interactive: false });
  b.register("kansoki", b.box("kansoki", [1.8, 1.4, 0.9], [-1.8, 0.7, 3], b.mat("#808890")));
  b.register("su", b.box("su", [1.2, 0.1, 0.8], [1.5, 0.8, 5], b.mat("#202820")));
  b.register("hakari", b.box("hakari", [0.6, 0.9, 0.6], [-2.4, 0.45, 7.5], b.mat("#b0b0a8")));
  b.register("koori", b.box("koori", [1.0, 0.6, 0.7], [2.3, 0.3, 9], b.mat("#c8d8e0")));
  b.sign("nr-s", ["作業小屋", "出荷前　枚数確認"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304040", fg: "#e0fff4" });
  b.lamp("nr", [0, 2.8, 3.5999999999999996], "#d8f0e8", 0.09, 6, true);
  b.lamp("nr", [0, 2.8, 8.399999999999999], "#d8f0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nr-hito", [0.0, 0, 10.4], { ...fig, cloth: "#080c0c", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nr-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
