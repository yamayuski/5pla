import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 祭り終わりの境内の屋台と参道（x=-3〜3, z=0〜12）。水槽 suisou, ポイ poi, 提灯 chochin, 袋 fukuro, 鳥居の脇道 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706048");
  const wall = b.mat("#403020");
  const ceil = b.mat("#06060a");
  b.room("kg", [0, 0, 6.0], 6, 12, 4.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 4.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("suisou", b.box("suisou", [2.0, 0.6, 1.0], [-1.8, 0.3, 2.8], b.mat("#4a7a9a")));
  b.register("poi", b.box("poi", [0.3, 0.1, 0.3], [-1.8, 0.65, 2.6], b.mat("#e0d0b0")));
  b.register("chochin", b.box("chochin", [0.5, 0.6, 0.5], [2.2, 2.0, 6.0], b.mat("#e04030")));
  b.register("fukuro", b.box("fukuro", [0.4, 0.5, 0.4], [2.0, 0.25, 8.6], b.mat("#a0c0d0")));
  b.sign("kg-s", ["屋台", "金魚　すくい　一回　百円　おしまい"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#06060a", fg: "#ffc080" });
  b.lamp("kg", [0, 3.8, 3.5999999999999996], "#ffc080", 0.09, 6, true);
  b.lamp("kg", [0, 3.8, 8.399999999999999], "#ffc080", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("kg-hito", [0.0, 0, 10.4], { ...fig, cloth: "#010102", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("kg-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
