import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 食品サンプル工房（x=-3〜3, z=0〜11）。乾燥棚 kansou, 型 kata, 蝋の鍋 nabe, 完成品の棚 kansei, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#a89878");
  const wall = b.mat("#c8b898");
  const ceil = b.mat("#887858");
  b.room("gs", [0, 0, 5.5], 6, 11, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#161208"), { locked: true, interactive: false });
  b.register("kansou", b.box("kansou", [0.5, 1.8, 1.6], [-2.7, 0.9, 4], b.mat("#b0a080")));
  b.register("kata", b.box("kata", [0.8, 0.3, 0.6], [2.2, 0.95, 4], b.mat("#e8e0d0")));
  b.register("nabe", b.box("nabe", [0.6, 0.5, 0.6], [2.3, 0.25, 7.5], b.mat("#808078")));
  b.register("kansei", b.box("kansei", [0.5, 1.8, 1.8], [-2.7, 0.9, 8], b.mat("#a08858")));
  b.sign("gs-s", ["工房", "サンプル　乾燥中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a08838", fg: "#ffffff" });
  b.lamp("gs", [0, 2.6999999999999997, 3.3], "#fff0c8", 0.09, 6, true);
  b.lamp("gs", [0, 2.6999999999999997, 7.699999999999999], "#fff0c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shokunin2", [1.4, 0, 9.0], { ...fig, cloth: "#d8c8a0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shokunin3", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
