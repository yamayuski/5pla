import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 結婚式場の控室と廊下（x=-3〜3, z=0〜12）。鏡台 kyodai, ドレスのトルソー torso, 席次表 sekiji, ブーケ bouquet, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#b8a0a0");
  const wall = b.mat("#d8c4c4");
  const ceil = b.mat("#8a7070");
  b.room("kk", [0, 0, 6.0], 6, 12, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#1c1414"), { locked: true, interactive: false });
  b.register("kyodai", b.box("kyodai", [1.2, 1.6, 0.5], [-2.2, 0.8, 4], b.mat("#e8d8d0")));
  b.register("torso", b.box("torso", [0.5, 1.5, 0.4], [2.4, 0.75, 4], b.mat("#f0e8e0")));
  b.register("sekiji", b.box("sekiji", [0.8, 0.05, 0.6], [2.2, 0.9, 8], b.mat("#f8f0e0")));
  b.register("bouquet", b.box("bouquet", [0.3, 0.4, 0.3], [-2.5, 0.9, 8.5], b.mat("#e0a0b0")));
  b.sign("kk-s", ["控室", "新婦控室　準備中"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#a06070", fg: "#ffffff" });
  b.lamp("kk", [0, 2.8, 3.5999999999999996], "#fff0f0", 0.09, 6, true);
  b.lamp("kk", [0, 2.8, 8.399999999999999], "#fff0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shinpu", [-1.6, 0, 9.6], { ...fig, cloth: "#f0f0f0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shinpu2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
