import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 道の駅の駐車場の車内と周辺（x=-3〜3, z=0〜12）。自分の車 jibun, 隣の車 tonari, 公衆トイレ toilet, 案内板 annai, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#303840");
  const wall = b.mat("#404850");
  const ceil = b.mat("#181e24");
  b.room("mc", [0, 0, 6.0], 6, 12, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010203"), { locked: true, interactive: false });
  b.register("jibun", b.box("jibun", [1.2, 1.2, 2.4], [0, 0.6, 3], b.mat("#d0d0d8")));
  b.register("tonari", b.box("tonari", [1.4, 1.3, 2.6], [-2.4, 0.65, 5], b.mat("#404858")));
  b.register("toilet", b.box("toilet", [1.4, 2.2, 1.4], [2.6, 1.1, 8], b.mat("#a0a8a8")));
  b.register("annai", b.box("annai", [0.9, 1.4, 0.1], [-2.5, 1.4, 10], b.mat("#d0d8c0")));
  b.sign("mc-s", ["道の駅", "駐車場　二十二時閉鎖　（車中泊は　ご遠慮ください）"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#283038", fg: "#d8e8ff" });
  b.lamp("mc", [0, 2.5999999999999996, 3.5999999999999996], "#c0d8ff", 0.09, 6, true);
  b.lamp("mc", [0, 2.5999999999999996, 8.399999999999999], "#c0d8ff", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("mc-hito", [0.0, 0, 10.6], { ...fig, cloth: "#04060a", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("mc-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
