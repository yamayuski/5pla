import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな試写室（x=-3〜3, z=0〜12）。スクリーン sukurin, 映写機 eishaki, 客席 kyakuseki, フィルム缶 kan, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a2a2a");
  const wall = b.mat("#2a1c1c");
  const ceil = b.mat("#201414");
  b.room("ss", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("sukurin", b.box("sukurin", [4.0, 2.0, 0.1], [0, 1.6, 11.6], b.mat("#d8d8d0")));
  b.register("eishaki", b.box("eishaki", [0.6, 0.7, 0.8], [0, 1.6, 1.0], b.mat("#303030")));
  b.register("kyakuseki", b.box("kyakuseki", [2.0, 0.8, 0.6], [-1.5, 0.4, 5], b.mat("#6a2020")));
  b.register("kan", b.box("kan", [0.5, 0.1, 0.5], [2.6, 0.1, 3], b.mat("#a0a098")));
  b.sign("ss-s", ["試写室", "試写中　扉を開けないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#503030", fg: "#ffe0d0" });
  b.lamp("ss", [0, 2.8, 3.5999999999999996], "#ffd0b0", 0.09, 6, true);
  b.lamp("ss", [0, 2.8, 8.399999999999999], "#ffd0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ss-hito", [0.0, 0, 10.8], { ...fig, cloth: "#0a0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ss-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
