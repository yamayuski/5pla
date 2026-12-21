import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 古い神社の拝殿の軒下（x=-3〜3, z=0〜12）。賽銭箱 saisen, 手水舎 mizuya, 石灯籠 touro, おみくじ結び所 omikuji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a504c");
  const wall = b.mat("#606860");
  const ceil = b.mat("#202420");
  b.room("yd", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#040604"), { locked: true, interactive: false });
  b.register("saisen", b.box("saisen", [1.2, 0.8, 0.6], [-1.8, 0.4, 3], b.mat("#604830")));
  b.register("mizuya", b.box("mizuya", [0.8, 0.8, 0.8], [2.6, 0.4, 5], b.mat("#909890")));
  b.register("touro", b.box("touro", [0.5, 1.4, 0.5], [-2.5, 0.7, 7.5], b.mat("#808080")));
  b.register("omikuji", b.box("omikuji", [1.0, 0.6, 0.1], [2.8, 1.4, 9.5], b.mat("#e0e0d0")));
  b.sign("yd-s", ["拝殿", "夕立　雨宿り　しばらく"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304030", fg: "#e8ffe8" });
  b.lamp("yd", [0, 2.5999999999999996, 3.5999999999999996], "#c0e0c0", 0.09, 6, true);
  b.lamp("yd", [0, 2.5999999999999996, 8.399999999999999], "#c0e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("yuu-hito", [-1.6, 0, 9.6], { ...fig, cloth: "#202820", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("yuu-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
