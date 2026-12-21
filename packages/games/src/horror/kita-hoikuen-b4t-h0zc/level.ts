import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 夜間保育室（x=-3〜3, z=0〜11）。園児の靴箱 kutsubako, 名簿 meibo, ブロック block, 絵本棚 ehon, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#d8c8a0");
  const wall = b.mat("#e0d0a8");
  const ceil = b.mat("#8a7a58");
  b.room("nh", [0, 0, 5.5], 6, 11, 2.6, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.6, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#050504"), { locked: true, interactive: false });
  b.register("kutsubako", b.box("kutsubako", [2.0, 1.0, 0.4], [-2.2, 0.5, 2.5], b.mat("#c0a070")));
  b.register("meibo", b.box("meibo", [0.5, 0.05, 0.4], [0.5, 0.9, 4.5], b.mat("#f0e8d0")));
  b.register("block", b.box("block", [0.8, 0.5, 0.8], [-1.5, 0.25, 6.5], b.mat("#d04040")));
  b.register("ehon", b.box("ehon", [1.6, 1.0, 0.4], [2.3, 0.5, 8.5], b.mat("#a08850")));
  b.sign("nh-s", ["保育室", "点呼　いちにち　かならず　じゅうにん"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#6a5a3a", fg: "#fff0c0" });
  b.lamp("nh", [0, 2.4, 3.3], "#fff0c0", 0.09, 6, true);
  b.lamp("nh", [0, 2.4, 7.699999999999999], "#fff0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("nh-hito", [0.0, 0, 9.8], { ...fig, cloth: "#0a0908", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("nh-hito2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
