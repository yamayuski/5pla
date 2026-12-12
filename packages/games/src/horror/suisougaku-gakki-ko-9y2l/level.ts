import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 楽器庫（x=-3〜3, z=0〜11）。ユーフォニアム euph, ドラム drum, 譜面台 fumen, 指揮棒 shiki, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#706858");
  const wall = b.mat("#908878");
  const ceil = b.mat("#383028");
  b.room("sg2", [0, 0, 5.5], 6, 11, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0c0a08"), { locked: true, interactive: false });
  b.register("euph", b.box("euph", [0.6, 0.8, 0.5], [-2.4, 0.4, 3.5], b.mat("#c8a030")));
  b.register("drum", b.box("drum", [0.8, 0.6, 0.8], [2.3, 0.3, 4.5], b.mat("#a02020")));
  b.register("fumen", b.box("fumen", [0.5, 1.4, 0.4], [-2.5, 0.7, 7.5], b.mat("#303030")));
  b.register("shiki", b.box("shiki", [0.05, 0.05, 0.5], [2.6, 0.95, 9], b.mat("#d0c8a0")));
  b.sign("sg2-s", ["楽器庫", "部員以外　立入禁止"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#a08040", fg: "#ffffff" });
  b.lamp("sg2", [0, 2.5999999999999996, 3.3], "#ffe8b8", 0.09, 6, true);
  b.lamp("sg2", [0, 2.5999999999999996, 7.699999999999999], "#ffe8b8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("shikisha", [1.6, 0, 8.6], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("shikisha2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
