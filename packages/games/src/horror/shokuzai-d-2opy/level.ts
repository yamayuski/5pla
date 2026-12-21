import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 廃病院の地下カルテ庫（x=-2.5〜2.5, z=0〜14）。カルテ棚 karute, 移動棚ハンドル handle, 検索端末 tanmatsu, 台車 daisha, 搬出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#808878");
  const wall = b.mat("#505848");
  const ceil = b.mat("#06080a");
  b.room("sz", [0, 0, 7.0], 5, 14, 2.8, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 5, 2.8, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#000102"), { locked: true, interactive: false });
  b.register("karute", b.box("karute", [1.8, 2.0, 0.6], [-1.6, 1.0, 3.0], b.mat("#a09880")));
  b.register("handle", b.box("handle", [0.5, 0.5, 0.3], [2.0, 1.0, 5.0], b.mat("#606060")));
  b.register("tanmatsu", b.box("tanmatsu", [0.8, 1.0, 0.6], [-1.8, 0.5, 8.0], b.mat("#404848")));
  b.register("daisha", b.box("daisha", [1.0, 0.8, 0.7], [1.9, 0.4, 10.0], b.mat("#707870")));
  b.sign("sz-s", ["カルテ庫", "破棄　予定　患者　番号　は　読ま　ない"], [0.9, 0.45], [0, 2.3, 13.9], Math.PI, { bg: "#06080a", fg: "#d0f0d0" });
  b.lamp("sz", [0, 2.5999999999999996, 4.2], "#d0f0d0", 0.09, 6, true);
  b.lamp("sz", [0, 2.5999999999999996, 9.799999999999999], "#d0f0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("sz-hito", [0.0, 0, 12.4], { ...fig, cloth: "#000102", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("sz-hito2", [0, 0, 13.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
