import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃業した結婚式場の控室と廊下（x=-2.5〜2.5, z=0〜11）。大鏡 kagami, ドレス dress, 化粧台 keshoudai, ブーケ bouquet, 会場への扉 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#8a7a80");
  const wall = b.mat("#6a5a60");
  const ceil = b.mat("#2a2024");
  b.room("sk", [0, 0, 5.5], 5, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#020102"), { locked: true, interactive: false });
  b.register("kagami", b.box("kagami", [1.6, 1.8, 0.1], [-2.0, 1.2, 3.5], b.mat("#a0a8b0")));
  b.register("dress", b.box("dress", [0.8, 1.6, 0.6], [1.8, 0.8, 5.5], b.mat("#f0f0f0")));
  b.register("keshoudai", b.box("keshoudai", [1.2, 0.8, 0.5], [-1.8, 0.4, 8.0], b.mat("#6a5a50")));
  b.register("bouquet", b.box("bouquet", [0.4, 0.4, 0.4], [0.0, 0.8, 6.0], b.mat("#c06080")));
  b.sign("sk-s", ["控室", "新婦様　準備中　入室はご遠慮ください"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#2a2024", fg: "#ffe0f0" });
  b.lamp("sk", [0, 2.5999999999999996, 3.3], "#ffe0f0", 0.09, 6, true);
  b.lamp("sk", [0, 2.5999999999999996, 7.699999999999999], "#ffe0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sk-hito", [0.0, 0, 9.4], { ...fig, cloth: "#080406", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sk-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
