import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 電報局の通信室（x=-3〜3, z=0〜12）。受信機 jushin, 電鍵 denken, 電文用紙 denbun, 配線盤 haisenban, 出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#585040");
  const wall = b.mat("#787060");
  const ceil = b.mat("#2c281c");
  b.room("dm", [0, 0, 6.0], 6, 12, 2.9, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 6, 2.9, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0804"), { locked: true, interactive: false });
  b.register("jushin", b.box("jushin", [0.8, 0.6, 0.5], [-2.4, 0.95, 3.5], b.mat("#505048")));
  b.register("denken", b.box("denken", [0.3, 0.1, 0.3], [2.5, 0.95, 4.5], b.mat("#a09050")));
  b.register("denbun", b.box("denbun", [0.4, 0.05, 0.3], [-2.5, 0.95, 8], b.mat("#e0d8b8")));
  b.register("haisenban", b.box("haisenban", [1.2, 1.6, 0.3], [2.5, 0.8, 9], b.mat("#403830")));
  b.sign("dm-s", ["通信室", "夜間受付　電報"], [0.9, 0.45], [0, 2.3, 11.9], Math.PI, { bg: "#807040", fg: "#fff8e0" });
  b.lamp("dm", [0, 2.6999999999999997, 3.5999999999999996], "#ffe8a8", 0.09, 6, true);
  b.lamp("dm", [0, 2.6999999999999997, 8.399999999999999], "#ffe8a8", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("dempou-h", [1.6, 0, 9.8], { ...fig, cloth: "#201c14", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("dempou-h2", [0, 0, 11.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
