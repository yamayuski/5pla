import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 小さな市立プラネタリウムのドームと客席（x=-3〜3, z=0〜12）。投影機 toueiki, 客席 kyakuseki, 操作卓 sousa, 星座早見 hayami, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#30303a");
  const wall = b.mat("#20202a");
  const ceil = b.mat("#04040a");
  b.room("pl", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000002"), { locked: true, interactive: false });
  b.register("toueiki", b.box("toueiki", [0.8, 1.2, 0.8], [0.0, 0.6, 3.0], b.mat("#202028")));
  b.register("kyakuseki", b.box("kyakuseki", [2.4, 0.5, 0.8], [-1.8, 0.25, 6.0], b.mat("#3a2a4a")));
  b.register("sousa", b.box("sousa", [1.2, 0.9, 0.6], [2.2, 0.45, 2.0], b.mat("#505058")));
  b.register("hayami", b.box("hayami", [0.5, 0.5, 0.1], [2.6, 1.2, 8.6], b.mat("#a0a8c0")));
  b.sign("pl-s", ["ドーム", "本日の投影は　終了しました"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#04040a", fg: "#a0a8ff" });
  b.lamp("pl", [0, 3.8, 3.5999999999999996], "#6070c0", 0.09, 6, true);
  b.lamp("pl", [0, 3.8, 8.399999999999999], "#6070c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("pl-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010104", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("pl-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
