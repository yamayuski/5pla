import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 団地裏のごみ集積所（x=-3〜3, z=0〜11）。段ボールの束 danbo, ネットの囲い net, 瓶のカゴ bin, 掲示板 keiji, 路地への出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a7066");
  const wall = b.mat("#545a50");
  const ceil = b.mat("#24281e");
  b.room("sg", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010201"), { locked: true, interactive: false });
  b.register("danbo", b.box("danbo", [1.2, 1.0, 0.8], [-1.8, 0.5, 3], b.mat("#8a7050")));
  b.register("net", b.box("net", [1.6, 1.0, 0.2], [1.8, 0.5, 5], b.mat("#386838")));
  b.register("bin", b.box("bin", [0.8, 0.6, 0.8], [-2.0, 0.3, 7.5], b.mat("#406050")));
  b.register("keiji", b.box("keiji", [0.9, 0.6, 0.1], [2.6, 1.5, 9.5], b.mat("#c8c0a0")));
  b.sign("sg-s", ["集積所", "可燃　不燃　それ以外は　持ち込まない"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#24281e", fg: "#d0e8c8" });
  b.lamp("sg", [0, 2.4, 3.3], "#d0e8c8", 0.09, 6, true);
  b.lamp("sg", [0, 2.4, 7.699999999999999], "#d0e8c8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sg-hito", [0.0, 0, 9.4], { ...fig, cloth: "#050504", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sg-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
