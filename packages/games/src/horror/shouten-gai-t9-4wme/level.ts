import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 商店街のアーケード（x=-3〜3, z=0〜22）。シャッター shutter, 福引き台 fukubiki, 時計 tokei, 公衆電話 denwa, アーケード出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a60");
  const wall = b.mat("#7a7a70");
  const ceil = b.mat("#2a2a20");
  b.room("st", [0, 0, 11.0], 6, 22, 5.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 5.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000000"), { locked: true, interactive: false });
  b.register("shutter", b.box("shutter", [0.1, 2.4, 5.0], [-2.8, 1.2, 6], b.mat("#808080")));
  b.register("fukubiki", b.box("fukubiki", [0.8, 1.0, 0.8], [2, 0.5, 9], b.mat("#c04030")));
  b.register("tokei", b.box("tokei", [0.6, 0.6, 0.1], [0, 3.0, 12], b.mat("#e0e0d0")));
  b.register("denwa", b.box("denwa", [0.5, 1.4, 0.5], [2.4, 0.7, 15], b.mat("#306030")));
  b.sign("st-s", ["アーケード", "夜間　巡回中　（只今　全店舗　閉店いたしました）"], [0.9, 0.45], [0, 2.3, 21.9], Math.PI, { bg: "#a04020", fg: "#fff4e0" });
  b.lamp("st", [0, 4.8, 6.6], "#ffe0a0", 0.09, 6, true);
  b.lamp("st", [0, 4.8, 15.399999999999999], "#ffe0a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("st-hito", [0.0, 0, 20.4], { ...fig, cloth: "#07070a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("st-hito2", [0, 0, 21.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
