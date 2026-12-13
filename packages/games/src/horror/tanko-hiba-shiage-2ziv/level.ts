import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 石切場の監視小屋（x=-3〜3, z=0〜12）。警報器 keihou, 起爆機 kibaku, ヘルメット helmet, 作業記録 kiroku, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#5c5c58");
  const wall = b.mat("#6c6c68");
  const ceil = b.mat("#262624");
  b.room("ts", [0, 0, 6.0], 6, 12, 2.7, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.7, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#080808"), { locked: true, interactive: false });
  b.register("keihou", b.box("keihou", [0.5, 0.4, 0.3], [-2.5, 1.4, 3], b.mat("#c03030")));
  b.register("kibaku", b.box("kibaku", [0.6, 0.4, 0.4], [2.4, 0.9, 5], b.mat("#404840")));
  b.register("helmet", b.box("helmet", [0.4, 0.25, 0.4], [-2.3, 0.9, 8], b.mat("#e0c030")));
  b.register("kiroku", b.box("kiroku", [0.4, 0.05, 0.3], [2.4, 0.95, 9.5], b.mat("#d8d0b8")));
  b.sign("ts-s", ["監視小屋", "発破　〇四時　待機"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#3c3c38", fg: "#fcfcec" });
  b.lamp("ts", [0, 2.5, 3.5999999999999996], "#e0e0d0", 0.09, 6, true);
  b.lamp("ts", [0, 2.5, 8.399999999999999], "#e0e0d0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("ishi-hito", [1.6, 0, 9.6], { ...fig, cloth: "#101010", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("ishi-hito2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
