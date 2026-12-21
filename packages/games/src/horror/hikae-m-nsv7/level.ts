import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 結婚式場の控室（x=-3〜3, z=0〜12）。鏡台 kagami, 衣装掛け kake, 祝電の箱 shuden, 席次表 sekiji, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7878");
  const wall = b.mat("#705a5a");
  const ceil = b.mat("#382a2a");
  b.room("hk", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020101"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [1.4, 1.8, 0.3], [-1.8, 0.9, 3], b.mat("#c0b8b8")));
  b.register("kake", b.box("kake", [1.6, 1.8, 0.3], [2.0, 0.9, 5.5], b.mat("#d8d0d0")));
  b.register("shuden", b.box("shuden", [0.5, 0.4, 0.4], [-2.0, 0.2, 8], b.mat("#e0c0c0")));
  b.register("sekiji", b.box("sekiji", [0.6, 0.8, 0.1], [1.5, 1.5, 9.8], b.mat("#f0f0e8")));
  b.sign("hk-s", ["控室", "新郎新婦　控室　ご来客は　お断り"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#382a2a", fg: "#fce8e8" });
  b.lamp("hk", [0, 2.8, 3.5999999999999996], "#fce8e8", 0.09, 6, true);
  b.lamp("hk", [0, 2.8, 8.399999999999999], "#fce8e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("hk-hito", [0.0, 0, 10.4], { ...fig, cloth: "#0a0606", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("hk-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
