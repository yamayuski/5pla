import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 牧場の搾乳室（x=-3〜3, z=0〜11）。搾乳機 sakunyu, 頭数表 atama, 牛乳タンク tank, 飼い葉桶 kaiba, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#7c8078");
  const wall = b.mat("#b8bcb0");
  const ceil = b.mat("#a0a498");
  b.room("sn", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#484c44"), { locked: true, interactive: false });
  b.register("sakunyu", b.box("sakunyu", [1.2, 0.8, 0.5], [-2.5, 0.4, 5], b.mat("#c0c8c8")));
  b.register("atama", b.box("atama", [0.9, 0.6, 0.05], [0, 1.7, 3.2], b.mat("#f0f0e8")));
  b.register("tank", b.cylinder("tank", 0.8, 1.6, [2.3, 0.8, 7], b.mat("#d0d8d8")));
  b.register("kaiba", b.box("kaiba", [1.6, 0.4, 0.5], [-2.4, 0.2, 8.5], b.mat("#8a6a40")));
  b.sign("sn-s", ["搾乳　五時", "牛を　驚かせない"], [0.8, 0.4], [0, 2.3, 10.9], Math.PI, { bg: "#e8f0e0", fg: "#284020" });
  b.lamp("sn", [0, 2.5, 4], "#f0f4e8", 0.12, 6, true);
  b.lamp("sn", [0, 2.5, 8], "#e8ecdc", 0.1, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ushikai", [2.3, 0, 9.5], { ...fig, cloth: "#383c34", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ushioto", [0, 0, 10.2], { ...fig, cloth: "#141810", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
