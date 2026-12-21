import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 墓地の管理小屋（x=-3〜3, z=0〜12）。台帳 daichou, 線香 senkou, 鍵束 kagi, 窓 mado6, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#485048");
  const wall = b.mat("#687068");
  const ceil = b.mat("#242824");
  b.room("hm", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080a08"), { locked: true, interactive: false });
  b.register("daichou", b.box("daichou", [0.5, 0.05, 0.4], [-2.4, 0.95, 3.5], b.mat("#c8c0a0")));
  b.register("senkou", b.box("senkou", [0.3, 0.2, 0.3], [2.5, 0.95, 4.5], b.mat("#a09070")));
  b.register("kagi", b.box("kagi", [0.3, 0.4, 0.1], [-2.9, 1.5, 8], b.mat("#707068")));
  b.register("mado6", b.box("mado6", [1.2, 0.9, 0.1], [2.9, 1.5, 9], b.mat("#304048")));
  b.sign("hm-s", ["管理小屋", "夜間巡回　墓守一名"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#505848", fg: "#f0f8e8" });
  b.lamp("hm", [0, 2.5, 3.5999999999999996], "#c8e0c0", 0.09, 6, true);
  b.lamp("hm", [0, 2.5, 8.399999999999999], "#c8e0c0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ishi-h", [1.7, 0, 9.8], { ...fig, cloth: "#383c38", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ishi-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
