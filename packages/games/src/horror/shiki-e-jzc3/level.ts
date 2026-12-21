import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 結婚式場の控室とチャペル前の廊下（x=-2〜2, z=0〜11）。ドレス dress, 化粧台の鏡 kagami, 席次表 sekiji, ブーケ bouquet, 非常口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8c0");
  const wall = b.mat("#b8a8a0");
  const ceil = b.mat("#3a2a2a");
  b.room("sk", [0, 0, 5.5], 4, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#030202"), { locked: true, interactive: false });
  b.register("dress", b.box("dress", [0.8, 1.8, 0.5], [-1.6, 0.9, 2.6], b.mat("#f8f4f0")));
  b.register("kagami", b.box("kagami", [1.0, 1.2, 0.1], [1.9, 1.4, 4.6], b.mat("#b0c0c8")));
  b.register("sekiji", b.box("sekiji", [0.9, 0.6, 0.1], [-1.9, 1.5, 6.6], b.mat("#f0e8d8")));
  b.register("bouquet", b.box("bouquet", [0.4, 0.4, 0.4], [1.4, 0.8, 8.4], b.mat("#e8a0b0")));
  b.sign("sk-s", ["控室", "新婦様　控室　お支度中"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#3a2a2a", fg: "#fff0e8" });
  b.lamp("sk", [0, 2.5999999999999996, 3.3], "#fff0e8", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 7.699999999999999], "#fff0e8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 9.2], { ...fig, cloth: "#050303", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
