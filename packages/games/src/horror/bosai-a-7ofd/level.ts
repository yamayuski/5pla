import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 静まり返った住宅街の公民館前と路地（x=-3〜3, z=0〜12）。スピーカー柱 pole, 掲示板 keiji, 自販機 jihanki, 回覧板 kairan, 路地の出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#6a6a70");
  const wall = b.mat("#505058");
  const ceil = b.mat("#1c1c24");
  b.room("bo", [0, 0, 6.0], 6, 12, 3, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 3, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#010103"), { locked: true, interactive: false });
  b.register("pole", b.box("pole", [0.3, 2.6, 0.3], [-2.4, 1.3, 2.5], b.mat("#707078")));
  b.register("keiji", b.box("keiji", [1.4, 1.0, 0.1], [2.6, 1.4, 4.5], b.mat("#6a5a40")));
  b.register("jihanki", b.box("jihanki", [0.8, 1.8, 0.7], [2.2, 0.9, 7.5], b.mat("#305080")));
  b.register("kairan", b.box("kairan", [0.4, 0.3, 0.1], [-1.5, 0.8, 9.0], b.mat("#d0c8a0")));
  b.sign("bo-s", ["公民館前", "これより　防災訓練放送を　行います　外に出ないでください"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#1c1c24", fg: "#d0d8f0" });
  b.lamp("bo", [0, 2.8, 3.5999999999999996], "#d0d8f0", 0.09, 6, true);
  b.lamp("bo", [0, 2.8, 8.399999999999999], "#d0d8f0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("bo-hito", [0.0, 0, 10.4], { ...fig, cloth: "#050508", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("bo-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
