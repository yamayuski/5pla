import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 役場の地下印刷室（x=-3〜3, z=0〜12）。謄写版 tousha, 原紙 genshi, インク缶 inku, 乾燥棚 kansou, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585040");
  const wall = b.mat("#787058");
  const ceil = b.mat("#2c2820");
  b.room("tf", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080604"), { locked: true, interactive: false });
  b.register("tousha", b.box("tousha", [1.0, 1.0, 0.8], [-2.2, 0.5, 3.5], b.mat("#383028")));
  b.register("genshi", b.box("genshi", [0.4, 0.03, 0.3], [2.5, 0.9, 4.5], b.mat("#e8e0c0")));
  b.register("inku", b.box("inku", [0.4, 0.4, 0.4], [-2.6, 0.2, 8], b.mat("#101010")));
  b.register("kansou", b.box("kansou", [0.4, 1.8, 1.6], [2.7, 0.9, 9], b.mat("#605038")));
  b.sign("tf-s", ["印刷室", "配布　明朝　全戸"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#403828", fg: "#f0e0b0" });
  b.lamp("tf", [0, 2.5999999999999996, 3.5999999999999996], "#d8c890", 0.09, 6, true);
  b.lamp("tf", [0, 2.5999999999999996, 8.399999999999999], "#d8c890", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("tousha-hito", [1.7, 0, 9.5], { ...fig, cloth: "#181410", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("tousha-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
