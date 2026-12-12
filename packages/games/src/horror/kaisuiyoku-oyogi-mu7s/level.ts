import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 海水浴場の監視塔と浜（x=-3〜3, z=0〜12）。監視台 kanshi, 救命浮輪 ukiwa, 旗竿 hata, ライフジャケット jaket, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#3a4a58");
  const wall = b.mat("#586a78");
  const ceil = b.mat("#2a3238");
  b.room("ky", [0, 0, 6.0], 6, 12, 3.2, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3.2, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#06080c"), { locked: true, interactive: false });
  b.register("kanshi", b.box("kanshi", [1.0, 1.2, 1.0], [-2.2, 0.6, 4], b.mat("#e0e0d8")));
  b.register("ukiwa", b.box("ukiwa", [0.6, 0.15, 0.6], [2.4, 0.9, 3.5], b.mat("#e04030")));
  b.register("hata", b.box("hata", [0.1, 2.4, 0.1], [2.6, 1.2, 7.5], b.mat("#c8c8c8")));
  b.register("jaket", b.box("jaket", [0.5, 0.6, 0.3], [-2.5, 0.3, 8.5], b.mat("#e08030")));
  b.sign("ky-s", ["海水浴場", "遊泳禁止　高波注意"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#c03020", fg: "#ffffff" });
  b.lamp("ky", [0, 3.0, 3.5999999999999996], "#c8d8f0", 0.09, 6, true);
  b.lamp("ky", [0, 3.0, 8.399999999999999], "#c8d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("oyogite", [1.6, 0, 9.8], { ...fig, cloth: "#2a3a48", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("oyogite2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
