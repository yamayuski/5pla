import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 独房棟の廊下（x=-3〜3, z=0〜14）。覗き窓 nozoki2, 巡視簿 junshi, 房番札 fuda2, 配膳口 haizenguchi, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#58585c");
  const wall = b.mat("#787880");
  const ceil = b.mat("#2c2c30");
  b.room("ks", [0, 0, 7.0], 6, 14, 3.0, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.0, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#08080c"), { locked: true, interactive: false });
  b.register("nozoki2", b.box("nozoki2", [0.3, 0.2, 0.1], [-2.9, 1.6, 3], b.mat("#202020")));
  b.register("junshi", b.box("junshi", [0.4, 0.05, 0.3], [2.5, 0.95, 5], b.mat("#d8d0b8")));
  b.register("fuda2", b.box("fuda2", [0.3, 0.2, 0.05], [-2.9, 1.8, 8], b.mat("#e0e0d0")));
  b.register("haizenguchi", b.box("haizenguchi", [0.4, 0.3, 0.1], [2.9, 0.9, 10], b.mat("#303030")));
  b.sign("ks-s", ["独房棟", "夜間巡視　一時間ごと"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#606068", fg: "#ffffff" });
  b.lamp("ks", [0, 2.8, 4.2], "#e0e0f0", 0.09, 6, true);
  b.lamp("ks", [0, 2.8, 9.799999999999999], "#e0e0f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shuujin", [-1.7, 0, 11], { ...fig, cloth: "#383840", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shuujin2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
