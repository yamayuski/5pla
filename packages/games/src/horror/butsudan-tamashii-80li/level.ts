import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 取り壊し前の古い仏間（x=-3〜3, z=0〜11）。仏壇 butsudan, 位牌 ihai, 鈴 rin, 仏間の襖 fusuma, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5048");
  const wall = b.mat("#706458");
  const ceil = b.mat("#241c14");
  b.room("bt", [0, 0, 5.5], 6, 11, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#060402"), { locked: true, interactive: false });
  b.register("butsudan", b.box("butsudan", [1.4, 1.6, 0.8], [-1.6, 0.8, 3], b.mat("#302418")));
  b.register("ihai", b.box("ihai", [0.8, 0.5, 0.2], [2.4, 1.1, 5], b.mat("#c0a040")));
  b.register("rin", b.box("rin", [0.3, 0.2, 0.3], [-2.5, 0.95, 7.5], b.mat("#c0a040")));
  b.register("fusuma", b.box("fusuma", [0.1, 1.8, 1.0], [2.9, 0.9, 9], b.mat("#d8c8a0")));
  b.sign("bt-s", ["仏間", "取り壊し　明日　午前"], [0.9, 0.45], [0, 2.3, 10.9], Math.PI, { bg: "#403020", fg: "#fff0d0" });
  b.lamp("bt", [0, 2.5, 3.3], "#f0d8a0", 0.09, 6, true);
  b.lamp("bt", [0, 2.5, 7.699999999999999], "#f0d8a0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("butsu-obaa", [-1.6, 0, 8.6], { ...fig, cloth: "#e8e0d0", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("butsu-obaa2", [0, 0, 10.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
