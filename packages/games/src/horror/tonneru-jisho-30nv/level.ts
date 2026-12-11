import type { LevelBuilder } from "@5pla/horror-kit/builders";
import type { BuildLevel } from "@5pla/horror-kit/game";

/** 旧道の廃トンネル（x=-2〜2, z=0〜16）。距離標 kyori、点検ハンマー hammer、避難坑 hinan、反射板 hansha、出口 exit-door。 */
export const buildLevel: BuildLevel = (b: LevelBuilder) => {
  const floor = b.mat("#4a4a42");
  const wall = b.mat("#6a6a60");
  const ceil = b.mat("#2e2e28");
  b.room("tj", [0, 0, 8.0], 4, 16, 3.4, { floor, wall, ceiling: ceil }, ["s"]);
  b.wallWithGap("entr", "x", [0, 0, 0], 4, 3.4, [0, 0.9, 2.1], wall);
  b.door("exit-door", [-0.45, 0, 0], 0.9, 2.1, 0, b.mat("#0a0a08"), { locked: true, interactive: false });
  b.register("kyori", b.box("kyori", [0.4, 0.4, 0.05], [-1.9, 1.6, 3], b.mat("#e0d8a0")));
  b.register("hammer", b.box("hammer", [0.1, 0.4, 0.1], [1.6, 0.2, 6], b.mat("#808080")));
  b.register("hinan", b.box("hinan", [1.0, 2.0, 0.1], [-1.7, 1.0, 10], b.mat("#202820")));
  b.register("hansha", b.box("hansha", [0.3, 0.3, 0.05], [1.9, 1.4, 13], b.mat("#e04020")));
  b.sign("tj-s", ["トンネル", "全長　一二〇〇メートル"], [0.9, 0.45], [0, 2.3, 15.9], Math.PI, { bg: "#608060", fg: "#ffffff" });
  b.lamp("tj", [0, 3.1999999999999997, 4.8], "#c0d0b0", 0.09, 6, true);
  b.lamp("tj", [0, 3.1999999999999997, 11.2], "#c0d0b0", 0.07, 6, true);
  const fig = { skin: "#bdb8ad", cloth: "#2c2a30", hair: "#080808", eyes: "#000000", height: 1.0 };
  b.figure("untenshu5", [0.0, 0, 13.6], { ...fig, cloth: "#303030", height: 1.05 }, false).rotation.y = Math.PI;
  b.figure("untenshu6", [0, 0, 15.2], { ...fig, cloth: "#0c0c0c", height: 1.2 }, false).rotation.y = Math.PI;
  return {};
};
