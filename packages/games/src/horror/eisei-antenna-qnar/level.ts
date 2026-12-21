import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 山上の受信所（x=-3〜3, z=0〜12）。受信機 jushin, モニター波形 hakei, ログ記録 rogu, 電源盤 dengen, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#384050");
  const wall = b.mat("#505868");
  const ceil = b.mat("#1c2028");
  b.room("ea", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#04060a"), { locked: true, interactive: false });
  b.register("jushin", b.box("jushin", [1.0, 1.2, 0.6], [-2.2, 0.6, 3], b.mat("#303840")));
  b.register("hakei", b.box("hakei", [1.0, 0.6, 0.1], [2.8, 1.6, 4.5], b.mat("#102030")));
  b.register("rogu", b.box("rogu", [0.4, 0.05, 0.3], [-2.5, 0.95, 7.5], b.mat("#d0d0c0")));
  b.register("dengen", b.box("dengen", [0.8, 1.4, 0.4], [2.5, 0.7, 9], b.mat("#506060")));
  b.sign("ea-s", ["受信所", "受信　中断なし"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#304858", fg: "#e0f4ff" });
  b.lamp("ea", [0, 2.5999999999999996, 3.5999999999999996], "#a0e0ff", 0.09, 6, true);
  b.lamp("ea", [0, 2.5999999999999996, 8.399999999999999], "#a0e0ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sora-hito", [1.6, 0, 9.4], { ...fig, cloth: "#0c1018", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sora-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
